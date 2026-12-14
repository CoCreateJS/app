import assert from 'node:assert/strict';
import test from 'node:test';
import { init as initApi, send } from '../../modules/api/src/server.js';
import { init as initEvaluate } from '../../modules/evaluate/src/server.js';
import { seedApisPayload } from '../src/apps/apis/config/data.js';
import github from '../src/apps/endpoints/config/github/data.js';
import base from '../src/apps/endpoints/config/data.js';

async function execute(name, data = {}) {
    const provider = { ...seedApisPayload.object.find(record => record.name === 'github-organizations'),
        token: 'github-test-token', owner: 'managed-owner' };
    const endpoint = [...github.object, ...base.object].find(item => item.name === name && item.apiId === provider.uuid);
    assert.ok(endpoint, `Endpoint '${name}' exists in the GitHub API configuration`);
    const evaluations = [];
    const requests = [];
    const server = {
        db: { async execute(request) { return { object: request.array === 'apis' ? [provider] : [endpoint] }; } },
        send: payload => payload,
        async fetch(url, options) {
            requests.push({ url: String(url), options });
            return new Response('{}', { headers: { 'content-type': 'application/json' } });
        }
    };
    const evaluate = initEvaluate(server);
    server.evaluate = async options => { evaluations.push(options); return evaluate(options); };
    await initApi(server);
    const payload = { execute: `api.github-organizations.${name}`, owner: 'managed-owner', data, organizationId: 'tenant' };
    await send(payload);
    assert.equal(payload.error, undefined, JSON.stringify(payload.error));
    assert.equal(evaluations.length, 1);
    assert.equal(evaluations[0].executeAST, endpoint);
    assert.equal(evaluations[0].scope.apiConfig, provider);
    assert.equal(requests.length, 1);
    return { payload, request: requests[0] };
}

test('template endpoint copies only the default branch into a private managed repository', async () => {
    const { request } = await execute('create-repository-from-template', {
        name: 'tenant-id', templateOwner: 'CoCreateJS', templateRepository: 'app-template'
    });
    assert.equal(request.url, 'https://api.github.com/repos/CoCreateJS/app-template/generate');
    assert.deepEqual(JSON.parse(request.options.body), {
        owner: 'managed-owner', name: 'tenant-id', private: true, include_all_branches: false
    });
    assert.equal(base.object.some(item => item.name === 'create-organization-repository'), false,
        'Do not retain the empty-repository creation path');
});

test('config lookup reads main through the managed API owner', async () => {
    const { request } = await execute('get-repository-file', {
        name: 'tenant-id', path: 'CoCreate.config.js', branch: 'main', owner: 'forged-owner'
    });
    assert.equal(request.url, 'https://api.github.com/repos/managed-owner/tenant-id/contents/CoCreate.config.js?ref=main');
    assert.equal(request.options.method, 'GET');
});

test('config update commits UTF-8 content against the known file SHA on main', async () => {
    const content = 'export default { name: "Tenant é", host: { $branch: {} } };\n';
    const { request } = await execute('update-repository-file', {
        name: 'tenant-id', path: 'CoCreate.config.js', branch: 'main', sha: 'file-sha', content, message: 'Initialize config'
    });
    assert.deepEqual(JSON.parse(request.options.body), {
        message: 'Initialize config', branch: 'main', sha: 'file-sha', content: Buffer.from(content).toString('base64')
    });
});

test('dev and test branches start from the configured main commit', async () => {
    for (const branch of ['dev', 'test']) {
        const { request } = await execute('create-repository-branch', { name: 'tenant-id', branch, sha: 'configured-commit' });
        assert.equal(request.url, 'https://api.github.com/repos/managed-owner/tenant-id/git/refs');
        assert.deepEqual(JSON.parse(request.options.body), { ref: `refs/heads/${branch}`, sha: 'configured-commit' });
    }
});

test('deploy key registration sends only a public key and grants write access to one repository', async () => {
    const { request } = await execute('create-repository-deploy-key', {
        name: 'tenant-id', publicKey: 'ssh-rsa AAAA', privateKey: 'must-not-be-sent', owner: 'forged-owner'
    });
    assert.equal(request.url, 'https://api.github.com/repos/managed-owner/tenant-id/keys');
    assert.deepEqual(JSON.parse(request.options.body), {
        title: 'CoCreate repository tenant-id', key: 'ssh-rsa AAAA', read_only: false
    });
});

test('SSH host keys are obtained from the GitHub metadata endpoint', async () => {
    const { request } = await execute('get-github-ssh-host-keys');
    assert.equal(request.url, 'https://api.github.com/meta');
    assert.equal(request.options.method, 'GET');
});
