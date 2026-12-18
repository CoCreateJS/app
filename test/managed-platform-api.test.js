import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from 'node:http';
import { once } from 'node:events';
import Config from '@cocreate/config';
import authorize from '../../modules/authorize/src/index.js';
import apiKeySeed from '../src/apps/api-keys/config/data.json' with { type: 'json' };
import { init as initManager } from '../../modules/cluster/src/manager.js';
import { init as initApi } from '../../modules/api/src/server.js';
import { deleteServer } from '../../modules/autoscaler/src/cleanup.js';

const managementRole = apiKeySeed.object.find(item => item.uuid === '6b0700000000000000000021');

test('managed-cluster role grants instance endpoints, updates and server-only inventory deletion', () => {
    const key = managementRole;
    assert.match(key.uuid, /^[a-f0-9]{24}$/);
    assert.equal(key.type, 'role');
    assert.equal(key.admin, false);
    assert.deepEqual(key.methods.post.$endpoint, ['create-instance', 'delete-instance']);
    assert.deepEqual(key.methods.object.update.$array, ['servers', 'clusters']);
    assert.deepEqual(key.methods.object.delete.$array, ['servers']);
});

test('direct managed HTTPS request passes HTTP authorization and endpoint permissions', async t => {
    t.mock.method(Config, 'get', () => undefined);
    t.mock.method(Config, 'query', async () => undefined);
    const credential = 'test-only-managed-network-key', calls = [], stateCalls = [];
    const key = { uuid: 'cluster-manager-key', type: 'apiKey', status: 'active', apiKey: credential, roles: [managementRole.uuid] };
    const authorizeDb = { async execute(query) {
        if (query.object?.some(item => item.uuid === managementRole.uuid)) return { object: [managementRole] };
        const suppliedKey = query.filter?.query?.$or?.find(item => item.apiKey)?.apiKey;
        return { object: suppliedKey === credential ? [key] : [] };
    } };
    const parent = {
        db: {
            getOrganization: async () => ({ uuid: 'direct-test-parent' }),
            execute: async request => { stateCalls.push(request); return { object: [request.object] }; }
        }, authorize: authorize.init({ db: authorizeDb }),
        api: { send: async envelope => {
            calls.push(envelope);
            return { ...envelope, data: { id: 'test-instance' } };
        } }
    };
    parent.api = { ...await initApi(parent), ...parent.api };
    parent.manager = await initManager(parent);
    const listener = createServer((req, res) => parent.manager.http(req, res));
    t.after(() => new Promise(resolve => { listener.close(resolve); listener.closeAllConnections(); }));
    listener.listen(0, '127.0.0.1'); await once(listener, 'listening');
    const nativeFetch = globalThis.fetch;
    t.mock.method(globalThis, 'fetch', async (url, options) => {
        assert.equal(url, 'https://parent.test/manager');
        assert.equal(options.body.includes(credential), false);
        assert.equal(JSON.parse(options.body).request, undefined);
        return nativeFetch(`http://127.0.0.1:${listener.address().port}/manager`, options);
    });
    const manager = await initManager({ isPrimary: true });
    Object.assign(manager, { organizationId: 'parent', host: 'parent.test', apiKey: credential });
    const payload = { execute: 'api.parent-cloud', endpoint: 'create-instance', method: 'post', organizationId: 'tenant', host: 'tenant.test', data: { clusterId: 'cluster-test' } };
    const result = await manager.send(payload);
    assert.equal(result.data.id, 'test-instance');
    assert.equal(calls[0].organizationId, 'direct-test-parent');
    assert.equal(calls[0].apiKey, undefined);
    await manager.send({ ...payload, endpoint: 'delete-instance' });
    await manager.send({ ...payload, endpoint: 'delete-instance', method: 'delete' });
    await assert.rejects(manager.send({ ...payload, endpoint: 'unrelated-operation' }), /403/);
    await assert.rejects(manager.send({ ...payload, endpoint: 'create-instance', method: 'delete' }), /403/);
    const wrongManager = await initManager({ isPrimary: true });
    Object.assign(wrongManager, { ...manager, apiKey: 'wrong-key' });
    await assert.rejects(wrongManager.send(payload), /403/);
    assert.equal(calls.length, 3);
    const patch = { uuid: 'server-1', worker2: { status: 'stopped' } };
    const mirrored = await manager.send({ execute: 'db.object.update', array: 'servers', object: patch, organizationId: 'tenant', host: 'tenant.test' });
    assert.deepEqual(mirrored.object[0], patch);
    assert.equal(stateCalls[0].organizationId, 'direct-test-parent');
    assert.equal(stateCalls[0].apiKey, undefined);
    const clusterPatch = { uuid: 'cluster-test', 'repositories.0.initialUpload.completed': true };
    assert.deepEqual((await manager.send({ execute: 'db.object.update', array: 'clusters', object: clusterPatch })).object[0], clusterPatch);
    assert.equal(stateCalls[1].array, 'clusters');

    const tenantDeletes = [];
    await deleteServer({ organizationId: 'tenant', host: 'tenant.test', manager,
        db: { execute: async request => { tenantDeletes.push(request); return { object: [] }; } }
    }, 'server-1');
    assert.equal(tenantDeletes[0].organizationId, 'tenant');
    assert.equal(stateCalls[2].execute, 'db.object.delete');
    assert.equal(stateCalls[2].organizationId, 'direct-test-parent');
    assert.deepEqual(stateCalls[2].object, [{ uuid: 'server-1' }]);

});

test('missing managed credentials prevent outbound requests', async t => {
    t.mock.method(Config, 'get', () => undefined);
    t.mock.method(Config, 'query', async () => undefined);
    t.mock.method(globalThis, 'fetch', () => assert.fail('Missing credentials must not send'));
    for (const connection of [{}, { host: 'parent.test' }, { host: 'https://wrong/path', apiKey: 'test' }]) {
        const manager = await initManager({ isPrimary: true });
        Object.assign(manager, { organizationId: 'parent', ...connection });
        await assert.rejects(manager.send({ method: 'post' }), /host and API key/);
    }
});
