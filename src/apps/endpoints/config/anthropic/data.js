/* Explicit endpoint execution definitions. */
export default {
  "execute": "db.object.update",
  "array": "endpoints",
  "upsert": true,
  "object": [
    {
      "apiId": "01a24cb43a6975db88f9f08123955519",
      "name": "create-message",
      "method": "post",
      "endpoint": "/messages",
      "data": "$payload.data",
      "description": "Creates a message using Anthropic's Messages API. Pass the provider-native request body in data.",
      "enabled": true,
      "uuid": "01a2760bf433720d91696ad82e12bebc"
    }
  ]
};
