/* Explicit endpoint execution definitions. */
export default {
  "execute": "db.object.update",
  "array": "endpoints",
  "upsert": true,
  "object": [
    {
      "apiId": "01a24cb43a6973649f10afe9b75887ce",
      "name": "create-chat-completion",
      "method": "post",
      "endpoint": "/chat/completions",
      "data": "$payload.data",
      "description": "Creates a Gemini response through Google's OpenAI-compatible Chat Completions API. Pass the provider-native request body in data.",
      "enabled": true,
      "uuid": "01a2760bf4337a84a24465bc0409c2e2"
    }
  ]
};
