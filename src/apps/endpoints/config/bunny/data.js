/* Explicit endpoint execution definitions. */
export default {
  "execute": "db.object.update",
  "array": "endpoints",
  "upsert": true,
  "object": [
    {
      "apiId": "01a24cb43a69741db0f0a8f12f69a746",
      "data": "$payload.data.record",
      "description": "Creates a DNS record in an existing Bunny DNS zone. Pass Bunny's record fields in data.record.",
      "enabled": false,
      "endpoint": {
        "$concat": [
          [
            "/dnszone/",
            "$payload.data.zoneId",
            "/records"
          ]
        ]
      },
      "method": "put",
      "name": "create-dns-record",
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
          "$JSON.stringify": "$payload.data.record"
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
      "$payload.bunny.net.create-dns-record": "$responseData",
      "uuid": "01a2760bf43275c3a97866c8386101a3"
    },
    {
      "apiId": "01a24cb43a69741db0f0a8f12f69a746",
      "description": "Deletes a DNS record from an existing Bunny DNS zone using its zone and record IDs.",
      "enabled": false,
      "endpoint": {
        "$concat": [
          [
            "/dnszone/",
            "$payload.data.zoneId",
            "/records/",
            "$payload.data.recordId"
          ]
        ]
      },
      "method": "delete",
      "name": "delete-dns-record",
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
      "$payload.bunny.net.delete-dns-record": "$responseData",
      "uuid": "01a2760bf4327d4a9d1a57ef847cbe5a"
    }
  ]
};
