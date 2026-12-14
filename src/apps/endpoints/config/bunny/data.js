/* Explicit endpoint execution definitions. */
export default {
  "execute": "db.object.update",
  "array": "endpoints",
  "upsert": true,
  "object": [
    {
      "apiId": "01a24cb43a69741db0f0a8f12f69a746",
      "name": "create-dns-record",
      "method": "put",
      "endpoint": {
        "$concat": [
          [
            "/dnszone/",
            "$payload.data.zoneId",
            "/records"
          ]
        ]
      },
      "description": "Creates a DNS record in an existing Bunny DNS zone. Pass Bunny's record fields in data.record.",
      "data": "$payload.data.record",
      "enabled": false,
      "uuid": "01a2760bf43275c3a97866c8386101a3"
    },
    {
      "apiId": "01a24cb43a69741db0f0a8f12f69a746",
      "name": "delete-dns-record",
      "method": "delete",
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
      "description": "Deletes a DNS record from an existing Bunny DNS zone using its zone and record IDs.",
      "enabled": false,
      "uuid": "01a2760bf4327d4a9d1a57ef847cbe5a"
    }
  ]
};
