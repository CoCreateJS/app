import assert from 'node:assert/strict';
import test from 'node:test';
import { execFile } from 'node:child_process';
import { evaluateAsync } from '../../modules/evaluate/src/server.js';
import aws from '../src/apps/endpoints/config/aws/data.js';
import providers from '../src/apps/endpoints/config/data.js';
import startup from '../src/apps/configs/config/autoscaler.js';

const script = startup.object[0].config.startupScript;
async function render(endpoint, apiKey) {
    const storage = { uuid: 'storage-id', name: 'primary', provider: 'custom', credentials: { value: 'test-only' } };
    const payload = { organizationId: 'platform', data: { storage: 'storage-id', host: 'tenant.example.com', environment: 'serverId=node\nclusterId=cluster', binaryUrl: 'https://example.com/runtime.tar.gz', startupScript: script, ...(apiKey !== undefined && { apiKey }) } };
    const sandbox = { Buffer, JSON,
        $db: { execute: async () => ({ object: [storage] }) }
    };
    for (const [name, action] of Object.entries(endpoint.actions)) {
        Object.assign(sandbox, await evaluateAsync({ executeAST: { [name]: action }, payload, sandbox }));
        if (name === 'bootstrapScriptBase64') break;
    }
    return { sandbox, storage };
}

for (const endpoint of [aws.object.find(item => item.name === 'create-instance'), ...providers.object.filter(item => item.name === 'create-instance')]) {
        test(`provider ${endpoint.apiId} never includes the API key in startup user data`, async () => {
        const key = 'test-only-key-\'-$`\\\nwith punctuation';
        const { sandbox, storage } = await render(endpoint, key);
        const configuration = JSON.parse(Buffer.from(sandbox.bootstrapConfigBase64, 'base64').toString());
        assert.deepEqual(configuration, { organizationId: 'platform', host: 'tenant.example.com', storage });
        assert.equal(sandbox.bootstrapScript.includes(key), false);
        assert.ok(sandbox.bootstrapScript.includes(sandbox.bootstrapConfigBase64));
        assert.match(sandbox.bootstrapScript, /chmod 600 \/root\/\.cocreate\/config.js/);
        const child = execFile('bash', ['-n']);
        child.stdin.end(sandbox.bootstrapScript);
        await new Promise((resolve, reject) => { child.on('error', reject); child.on('exit', code => code === 0 ? resolve() : reject(new Error(`bash syntax check failed: ${code}`))); });
    });
}

test('a missing API key is omitted rather than written as an undefined credential', async () => {
    const { sandbox } = await render(aws.object.find(item => item.name === 'create-instance'));
    const configuration = JSON.parse(Buffer.from(sandbox.bootstrapConfigBase64, 'base64').toString());
    assert.equal(Object.hasOwn(configuration, 'apiKey'), false);
});
