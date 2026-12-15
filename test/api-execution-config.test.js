import test from 'node:test';
import assert from 'node:assert/strict';
import { init as initApi, send } from '../../modules/api/src/server.js';
import { init as initEvaluate } from '../../modules/evaluate/src/server.js';
import { seedApisPayload as apiSeed } from '../src/apps/apis/config/data.js';
import endpointSeed from '../src/apps/endpoints/config/data.js';
import awsSeed from '../src/apps/endpoints/config/aws/data.js';
import atlasSeed from '../src/apps/endpoints/config/mongodb/data.js';
import webhookSeed from '../src/apps/webhooks/config/data.js';

function createServer(provider, endpoint, services = {}) {
    const requests = [];
    const evaluations = [];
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
    const evaluate = initEvaluate(server);
    server.evaluate = async options => {
        evaluations.push(options);
        return evaluate(options);
    };
    initApi(server);
    return { server, requests, evaluations, sent };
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
    assert.equal(fixture.evaluations.length, 1);
    assert.equal(fixture.evaluations[0].executeAST, endpoint);
    assert.equal(fixture.evaluations[0].scope.apiConfig, provider);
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
    assert.equal(fixture.evaluations.length, 1);
    assert.equal(fixture.evaluations[0].executeAST, endpoint);
    assert.equal(fixture.evaluations[0].scope.apiConfig, provider);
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
    assert.equal(fixture.evaluations.length, 1);
    assert.equal(fixture.evaluations[0].executeAST, endpoint);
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
    const endpoint = {
        requestUrl: { '$URL': ['/xml', '$apiConfig.url'] },
        requestOptions: { method: 'GET' },
        upstream: { '$server.fetch': ['$requestUrl', '$requestOptions'] },
        responseText: { '$upstream.text': [] },
        '$payload.stripe.read-xml': { '$xmlToObject': ['$responseText'] }
    };
    const payload = {};

    await evaluate({
        executeAST: endpoint,
        payload,
        scope: { apiConfig: { url: 'https://example.test', headers: {} } }
    });

    assert.equal(payload.stripe['read-xml'].root.value, 'parsed');
});

test('configured Stripe webhook verifies the original body and evaluates once with raw API config', async () => {
    const webhook = webhookSeed.object.find(record => record.path === 'stripe/payments' && record.description.startsWith('Verifies'));
    const provider = { ...apiSeed.object.find(record => record.uuid === webhook.apiId), webhookSecret: 'signing-secret' };
    const evaluations = [];
    const reads = [];
    let signatureComparison;
    const server = {
        db: {
            async getOrganizationId({ host }) { assert.equal(host, 'tenant.example'); return 'tenant'; },
            async execute(request) {
                reads.push(request);
                return { object: request.array === 'webhooks' ? [webhook] : [provider] };
            }
        },
        kms: { security: {
            createWebhookSignature: (body, secret, options) => {
                assert.equal(body.toString(), rawBody.toString());
                assert.equal(secret, 'signing-secret');
                assert.equal(options.timestamp, '123');
                return 't=123,v1=signature';
            },
            timingSafeEqual: (expected, received) => { signatureComparison = [expected, received]; return true; }
        } }
    };
    const evaluate = initEvaluate(server);
    server.evaluate = async options => { evaluations.push(options); return evaluate(options); };
    const api = await initApi(server);
    const rawBody = Buffer.from('{ "type" : "customer.created" }');
    const request = {
        rawBody,
        url: '/webhooks/stripe/payments',
        headers: { host: 'tenant.example', 'stripe-signature': 't=123,v1=signature' }
    };
    const response = {
        writableEnded: false,
        writeHead(status, headers) { this.statusCode = status; this.headers = headers; },
        end(body) { this.body = body; this.writableEnded = true; }
    };

    const requestUrl = new URL('https://tenant.example/webhooks/stripe/payments');
    await api.webhook(request, response, requestUrl);

    assert.deepEqual(reads.map(read => read.array), ['webhooks', 'apis']);
    assert.equal(evaluations.length, 1);
    assert.equal(evaluations[0].executeAST, webhook);
    assert.equal(evaluations[0].scope.apiConfig, provider);
    assert.deepEqual(evaluations[0].payload, { organizationId: 'tenant', host: 'tenant.example' });
    assert.equal(evaluations[0].scope.request, request);
    assert.equal(evaluations[0].scope.response, response);
    assert.equal(evaluations[0].scope.requestUrl, requestUrl);
    assert.deepEqual(signatureComparison, ['t=123,v1=signature', 't=123,v1=signature']);
    assert.equal(response.statusCode, 200);
    assert.equal(response.body, '{"received":true}');
});

test('configured Twilio webhook parses form data, stores it through tenant scoped DB, and responds with XML', async () => {
    const webhook = webhookSeed.object.find(record => record.path === 'twilio/incoming-sms');
    const provider = apiSeed.object.find(record => record.uuid === webhook.apiId);
    const writes = [];
    const server = {
        db: {
            async getOrganizationId({ host }) { assert.equal(host, 'tenant.example'); return 'tenant'; },
            async execute(request) {
                if (request.array === 'webhooks') return { object: [webhook] };
                if (request.array === 'apis') return { object: [provider] };
                writes.push(request);
                return { object: [{ uuid: 'message-uuid' }] };
            }
        }
    };
    server.evaluate = initEvaluate(server);
    const api = await initApi(server);
    const rawBody = Buffer.from('From=%2B15551234567&Body=Hello%20there');
    const request = {
        rawBody,
        url: '/webhooks/twilio/incoming-sms',
        headers: { host: 'tenant.example', 'content-type': 'application/x-www-form-urlencoded' }
    };
    const response = {
        writableEnded: false,
        writeHead(status, headers) { this.statusCode = status; this.headers = headers; },
        end(body) { this.body = body; this.writableEnded = true; }
    };

    const requestUrl = new URL('https://tenant.example/webhooks/twilio/incoming-sms');
    await api.webhook(request, response, requestUrl);

    assert.equal(writes.length, 1);
    assert.equal(writes[0].organizationId, 'tenant');
    assert.equal(writes[0].execute, 'db.object.create');
    assert.equal(writes[0].array, 'chat_messages');
    assert.equal(writes[0].object[0].sender_phone, '+15551234567');
    assert.equal(writes[0].object[0].message_body, 'Hello there');
    assert.equal(typeof writes[0].object[0].received_at, 'number');
    assert.equal(response.statusCode, 200);
    assert.match(response.headers['Content-Type'], /application\/xml/);
    assert.match(response.body, /<Response>/);
});
