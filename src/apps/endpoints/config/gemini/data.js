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
      "uuid": "01a2760bf4337a84a24465bc0409c2e2",
      "requestBaseUrl": "$apiConfig.url",
      "requestParams": null,
      "requestPath": "$endpoint",
      "requestUrl": {
        "$URL": [
          "$requestPath",
          "$requestBaseUrl"
        ]
      },
      "requestOptions": {
        "method": {
          "$method.toUpperCase": []
        },
        "headers": {
          "$Object.assign": [
            {},
            {
              "$evaluateAsync": {
                "$JSON.stringify": "$apiConfig.headers"
              }
            }
          ]
        },
        "body": {
          "$JSON.stringify": "$payload.data"
        }
      },
      "upstream": {
        "$server.fetch": [
          "$requestUrl",
          "$requestOptions"
        ]
      },
      "responseText": {
        "$upstream.text": []
      },
      "responseData": {
        "$if.$responseText.$type": {
          "string": {
            "$if.$responseText.$regex": {
              "\\S": {
                "$JSON.parse": "$responseText"
              },
              "$else": null
            }
          },
          "$else": null
        }
      },
      "$payload.gemini.create-chat-completion": "$responseData"
    }
  ]
};
