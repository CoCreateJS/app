/* Explicit endpoint execution definitions. */
export default {
  "execute": "db.object.update",
  "array": "endpoints",
  "upsert": true,
  "object": [
    {
      "apiId": "01a24cb43a697c0d88ba6ef1f0949597",
      "name": "create-response",
      "method": "post",
      "endpoint": "/responses",
      "data": "$payload.data",
      "description": "Creates a model response using OpenAI's Responses API. Pass the provider-native request body in data.",
      "enabled": true,
      "uuid": "01a2760bf43274fc9265840fa8290c2f"
    }
  ]
};
