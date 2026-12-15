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
      "uuid": "01a2760bf433720d91696ad82e12bebc",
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
      "$payload.Claude.create-message": "$responseData"
    }
  ]
};
