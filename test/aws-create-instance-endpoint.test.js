import assert from 'node:assert/strict';
import test from 'node:test';
import { init as initApi, send } from '../../modules/api/src/server.js';
import { init as initEvaluate } from '../../modules/evaluate/src/server.js';
import { seedApisPayload } from '../src/apps/apis/config/data.js';
import awsSeed from '../src/apps/endpoints/config/aws/data.js';

test('AWS endpoint constructs and executes its request through the single endpoint evaluation', async () => {
    const provider = { ...seedApisPayload.object.find(record => record.name === 'aws'),
        accessKeyId: 'TEST_ACCESS_KEY', secretAccessKey: 'test-secret' };
    const endpoint = awsSeed.object.find(record => record.name === 'create-member-account');
    const reads = [];
    const evaluations = [];
    const requests = [];
    const server = {
        db: { async execute(request) {
            reads.push(request);
            return { object: request.array === 'apis' ? [provider] : [endpoint] };
        } },
        send: payload => payload,
        kms: { security: {
            transform: () => '20261214T120000Z',
            createAwsSigV4Token: (...args) => {
                assert.equal(args[0].method, 'POST');
                assert.equal(args[1].accessKeyId, 'TEST_ACCESS_KEY');
                return 'signed-test-token';
            }
        } },
        async fetch(url, options) {
            requests.push({ url: String(url), options });
            return new Response('{"CreateAccountStatus":{"Id":"request_test","State":"IN_PROGRESS","AccountName":"Example"}}');
        }
    };
    const evaluate = initEvaluate(server);
    server.evaluate = async options => { evaluations.push(options); return evaluate(options); };
    await initApi(server);

    const payload = {
        execute: 'api.aws.create-member-account',
        data: { accountName: 'Example', rootEmail: 'owner@example.test' },
        organizationId: 'platform'
    };
    await send(payload);

    assert.deepEqual(reads.map(read => read.array), ['apis', 'endpoints']);
    assert.deepEqual(reads[1].filter.query, { apiId: provider.uuid, name: 'create-member-account', enabled: true });
    assert.equal(evaluations.length, 1);
    assert.equal(evaluations[0].executeAST, endpoint);
    assert.equal(evaluations[0].scope.apiConfig, provider);
    assert.equal(requests.length, 1);
    assert.deepEqual(JSON.parse(requests[0].options.body), {
        AccountName: 'Example',
        Email: 'owner@example.test',
        RoleName: 'OrganizationAccountAccessRole'
    });
    assert.deepEqual(payload.aws['create-member-account'], {
        createAccountRequestId: 'request_test',
        state: 'IN_PROGRESS',
        accountName: 'Example'
    });
});
