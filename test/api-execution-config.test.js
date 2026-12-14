import test from 'node:test';
import assert from 'node:assert/strict';
import { init as initApi, send } from '../../modules/api/src/server.js';
import { init as initEvaluate } from '../../modules/evaluate/src/server.js';
import { addHttpExecution } from '../src/apps/endpoints/config/httpExecution.js';
import apiSeed from '../src/apps/apis/config/data.js';
import endpointSeed from '../src/apps/endpoints/config/data.js';
import awsSeed from '../src/apps/endpoints/config/aws/data.js';
import atlasSeed from '../src/apps/endpoints/config/mongodb/data.js';

function createServer(provider, endpoint, services = {}) {
    const requests = [];
    const sent = [];
    const server = {
        db: {
            async execute(request) {
                return { object: request.array === 'apis' ? [provider] : [endpoint] };
            }
        },
        send(payload) { sent.push(payload); return payload; },
        ...services
    };
    server.evaluate = initEvaluate(server);
    initApi(server);
    return { server, requests, sent };
}

test('Stripe endpoint explicitly fetches its request template and mutates the payload with parsed JSON', async () => {
    const provider = apiSeed.object.find(record => record.name === 'stripe' && record.type === 'payments');
    const endpoint = endpointSeed.object.find(record => record.name === 'create-payment-intent');
    provider.key = 'test-key';
    const fixture = createServer(provider, endpoint, {
        async fetch(url, options) {
            fixture.requests.push({ url: String(url), options });
            return new Response('{"id":"pi_test","status":"requires_payment_method"}', {
                headers: { 'content-type': 'application/json' }
            });
        }
    });
    const payload = {
        execute: 'api.stripe.create-payment-intent',
        amount: 1250,
        currency: 'usd',
        metadata: { source: 'test' },
        organizationId: 'tenant'
    };

    await send(payload);

    assert.equal(fixture.requests.length, 1);
    assert.equal(fixture.requests[0].url, 'https://api.stripe.com/v1/payment_intents');
    assert.equal(fixture.requests[0].options.method, 'POST');
    assert.equal(fixture.requests[0].options.headers.Authorization, 'Bearer test-key');
    assert.equal(fixture.requests[0].options.headers['content-type'], 'application/json');
    assert.deepEqual(JSON.parse(fixture.requests[0].options.body), {
        amount: 1250,
        currency: 'usd',
        payment_method_types: ['card'],
        metadata: { source: 'test' }
    });
    assert.deepEqual(payload.stripe['create-payment-intent'], {
        id: 'pi_test', status: 'requires_payment_method'
    });
    assert.equal(payload.webhookSecret, undefined);
    assert.equal(payload.key, undefined);
    assert.equal(fixture.sent[0], payload);
});

test('Atlas endpoint uses an explicit OAuth Fetch followed by the configured API Fetch', async () => {
    const provider = apiSeed.object.find(record => record.name === 'mongodb-atlas-admin');
    const endpoint = atlasSeed.object.find(record => record.name === 'create-organization');
    const fixture = createServer(provider, endpoint, {
        kms: { security: { base64Encode: value => Buffer.from(value).toString('base64') } },
        async fetch(url, options) {
            fixture.requests.push({ url: String(url), options });
            return fixture.requests.length === 1
                ? new Response('{"access_token":"oauth-token"}')
                : new Response('{"id":"org_test","name":"Example"}');
        }
    });
    const payload = {
        execute: 'api.mongodb-atlas-admin.create-organization',
        data: { organizationName: 'Example' },
        organizationId: 'tenant'
    };

    await send(payload);

    assert.equal(fixture.requests.length, 2);
    assert.equal(fixture.requests[0].url, 'https://cloud.mongodb.com/api/oauth/token');
    assert.equal(String(fixture.requests[0].options.body), 'grant_type=client_credentials');
    assert.equal(fixture.requests[1].url, 'https://cloud.mongodb.com/orgs');
    assert.equal(fixture.requests[1].options.headers.Authorization, 'Bearer oauth-token');
    assert.deepEqual(payload['mongodb-atlas-admin']['create-organization'], {
        id: 'org_test', name: 'Example'
    });
});

test('AWS account endpoint uses initialized KMS helpers and parses the explicit Fetch response', async () => {
    const provider = apiSeed.object.find(record => record.name === 'aws');
    const endpoint = awsSeed.object.find(record => record.name === 'create-member-account');
    const fixture = createServer(provider, endpoint, {
        kms: { security: {
            transform: () => '20261214T120000Z',
            createAwsSigV4Token: () => 'signed-test-token'
        } },
        async fetch(url, options) {
            fixture.requests.push({ url: String(url), options });
            return new Response('{"CreateAccountStatus":{"Id":"request_test","State":"IN_PROGRESS","AccountName":"Example"}}');
        }
    });
    const payload = {
        execute: 'api.aws.create-member-account',
        data: { accountName: 'Example', rootEmail: 'owner@example.test' },
        organizationId: 'tenant'
    };

    await send(payload);

    assert.equal(fixture.requests.length, 1);
    assert.deepEqual(JSON.parse(fixture.requests[0].options.body), {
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


test('endpoint AST can consume a native Fetch response and parse XML', async () => {
    const server = {
        async fetch(url, options) {
            assert.equal(String(url), 'https://example.test/xml');
            assert.equal(options.method, 'GET');
            return new Response('<root><value>parsed</value></root>');
        }
    };
    const evaluate = initEvaluate(server);
    const endpoint = addHttpExecution({
        name: 'read-xml',
        method: 'get',
        endpoint: '/xml',
        responseFormat: 'xml'
    }, 'stripe');
    const payload = {};

    await evaluate({
        executeAST: endpoint,
        payload,
        scope: { apiConfig: { url: 'https://example.test', headers: {} } }
    });

    assert.equal(payload.stripe['read-xml'].root.value, 'parsed');
});
