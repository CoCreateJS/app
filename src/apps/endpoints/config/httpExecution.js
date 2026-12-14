/**
 * Adds explicit Fetch execution to an endpoint AST. Request data stays in the
 * endpoint definition, while the provider settings come from Evaluate's
 * `$apiConfig` scope and Fetch remains a native Response.
 */
export function addHttpExecution(sourceEndpoint, apiName) {
    const endpoint = replaceApiSend(sourceEndpoint);
    const provider = apiName;
    const resultKey = `$payload.${provider}.${endpoint.name}`;
    const nestedExecution = containsApiSend(endpoint.actions);
    const handledByActions = nestedExecution && (endpoint.resolved === true || endpoint.return);
    const responseFormat = endpoint.responseFormat || (endpoint.encoding === 'form' ? 'xml' : 'json');
    const requestData = endpoint.data !== undefined ? endpoint.data
        : endpoint.requestTemplate !== undefined ? endpoint.requestTemplate
        : undefined;
    const resultSource = endpoint.return?.data || (handledByActions
        ? (hasActionResult(endpoint.data) ? endpoint.data : '$actions.aws.data')
        : '$responseData');

    const ast = { ...endpoint };
    delete ast.resolved;
    delete ast.return;
    delete ast.responseFormat;

    if (handledByActions) {
        ast[resultKey] = responseFormat === 'xml'
            ? { '$xmlToObject': [resultSource] }
            : resultSource;
        return ast;
    }

    ast.requestBaseUrl = endpoint.url === undefined ? '$apiConfig.url' : '$url';
    ast.requestParams = endpoint.searchParams === undefined
        ? null
        : { '$URLSearchParams': ['$searchParams'] };
    ast.requestPath = endpoint.searchParams === undefined
        ? '$endpoint'
        : { '$concat': [['$endpoint', '?', { '$requestParams.toString': [] }]] };
    ast.requestUrl = { '$URL': ['$requestPath', '$requestBaseUrl'] };
    const headerArgs = [{}, '$apiConfig.headers'];
    if (endpoint.headers !== undefined) headerArgs.push('$headers');
    ast.requestOptions = {
        method: { '$method.toUpperCase': [] },
        headers: { '$Object.assign': headerArgs }
    };
    if (requestData !== undefined) {
        ast.requestOptions.body = endpoint.encoding === 'form'
            ? { '$URLSearchParams': [requestData] }
            : { '$JSON.stringify': requestData };
    }
    ast.upstream = { '$server.fetch': ['$requestUrl', '$requestOptions'] };
    ast.responseText = { '$upstream.text': [] };
    ast.responseData = responseFormat === 'xml'
        ? { '$xmlToObject': ['$responseText'] }
        : {
            '$if.$responseText.$type': {
                string: {
                    '$if.$responseText.$regex': {
                        '\\S': { '$JSON.parse': '$responseText' },
                        '$else': null
                    }
                },
                '$else': null
            }
        };
    ast[resultKey] = '$responseData';
    return ast;
}

function containsApiSend(value) {
    if (!value || typeof value !== 'object') return false;
    if (Array.isArray(value)) return value.some(containsApiSend);
    return Object.entries(value).some(([key, item]) =>
        key === '$api.send' || key === '$server.fetch' || containsApiSend(item));
}

function hasActionResult(value) {
    if (typeof value === 'string') return value.includes('$actions.');
    if (!value || typeof value !== 'object') return false;
    return Object.values(value).some(hasActionResult);
}

function makeRequestOptions(request) {
    const headerArgs = [{}, '$apiConfig.headers'];
    if (request.headers !== undefined) headerArgs.push('$headers');
    const options = { method: { '$method.toUpperCase': [] }, headers: { '$Object.assign': headerArgs } };
    if (request.data !== undefined) {
        options.body = request.encoding === 'form'
            ? { '$URLSearchParams': [request.data] }
            : { '$JSON.stringify': request.data };
    }
    return options;
}

/** Convert a legacy API request directive into a local, explicit Fetch AST. */
export function replaceApiSend(value) {
    if (Array.isArray(value)) return value.map(replaceApiSend);
    if (!value || typeof value !== 'object') return value;

    if (Object.hasOwn(value, '$api.send')) {
        const request = replaceApiSend(value['$api.send']);
        const accept = request.headers?.Accept ?? request.headers?.accept ?? '';
        const responseFormat = request.encoding === 'form' && !String(accept).includes('json') ? 'text' : 'json';
        return {
            url: request.url || '$apiConfig.url',
            endpoint: request.endpoint || '/',
            method: request.method || 'get',
            headers: request.headers,
            encoding: request.encoding,
            requestBaseUrl: '$url',
            requestUrl: { '$URL': ['$endpoint', '$requestBaseUrl'] },
            requestOptions: makeRequestOptions(request),
            apiUpstream: { '$server.fetch': ['$requestUrl', '$requestOptions'] },
            apiResponseText: { '$apiUpstream.text': [] },
            data: responseFormat === 'text'
                ? '$apiResponseText'
                : {
                    '$if.$apiResponseText.$type': {
                        string: {
                            '$if.$apiResponseText.$regex': {
                                '\\S': { '$JSON.parse': '$apiResponseText' },
                                '$else': null
                            }
                        },
                        '$else': null
                    }
                }
        };
    }

    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, replaceApiSend(item)]));
}
