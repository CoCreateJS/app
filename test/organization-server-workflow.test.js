import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluateAsync } from '@cocreate/evaluate';
import aws from '../src/apps/endpoints/config/aws/data.js';
import providers from '../src/apps/endpoints/config/data.js';

test('all provider macros preserve an already prepared tenant startup script', async () => {
    const script = '#!/bin/bash\n# prepared tenant startup; no platform credentials\n';
    const endpoints = [...aws.object, ...providers.object].filter(item => item.name === 'create-instance' && item.actions);
    assert.ok(endpoints.length);
    for (const endpoint of endpoints) {
        const payload = { organizationId: 'platform', data: { storage: 'storage-api', startupScript: JSON.stringify({ $concat: [[script]] }) } };
        const sandbox = { Buffer,
            $db: { execute: async () => ({ object: [{ name: 'platform-storage', provider: 'mongodb', connectionString: 'not-for-tenant' }] }) } };
        for (const [name, action] of Object.entries(endpoint.actions)) {
            Object.assign(sandbox, await evaluateAsync({ executeAST: { [name]: action }, payload, sandbox }));
            if (name === 'bootstrapScriptBase64') break;
        }
        assert.equal(sandbox.bootstrapScript, script);
    }
});
