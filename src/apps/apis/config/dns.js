/* Provider configuration records synchronized from seedCoCreateDB/apis.json. */
export const seedApisPayload = {
  execute: 'db.object.update',
  array: 'apis',
  upsert: true,
  object: [
  {
    "description": "Cloudflare DNS integration for managing load balancer monitors, origin pools, and cluster hostnames.",
    "enabled": true,
    "headers": {
      "Authorization": {
        "$concat": [
          [
            "Bearer ",
            "$apiConfig.apiToken"
          ]
        ]
      },
      "content-type": "application/json"
    },
    "name": "cloudflare",
    "provider": "cloudflare",
    "type": "dns",
    "url": "https://api.cloudflare.com/client/v4",
    "icon": "/assets/images/providers/cloudflare.svg",
    "apiToken": "",
    "UUID": "01a24cb43a6977e8b099db058cef85e6",
    "_id": "01a24cb43a6977e8b099db058cef85e6",
    "uuid": "01a24cb43a6977e8b099db058cef85e6"
  },
  {
    "description": "DNSimple DNS and domain management connection.",
    "enabled": false,
    "name": "DNSimple",
    "provider": "dnsimple",
    "type": "dns",
    "icon": "/assets/images/providers/dnsimple.svg",
    "accountId": "",
    "token": "",
    "UUID": "01a24cb43a697e8785750182c2c9d582",
    "_id": "01a24cb43a697e8785750182c2c9d582",
    "uuid": "01a24cb43a697e8785750182c2c9d582",
    "headers": {}
  },
  {
    "description": "bunny.net DNS connection.",
    "enabled": false,
    "name": "bunny.net",
    "provider": "bunny",
    "type": "dns",
    "icon": "/assets/images/providers/bunny.svg",
    "apiKey": "",
    "key": "",
    "headers": {
      "AccessKey": "$apiConfig.apiKey",
      "Accept": "application/json",
      "content-type": "application/json"
    },
    "url": "https://api.bunny.net",
    "UUID": "01a24cb43a69741db0f0a8f12f69a746",
    "_id": "01a24cb43a69741db0f0a8f12f69a746",
    "uuid": "01a24cb43a69741db0f0a8f12f69a746"
  },
  {
    "description": "DNS Made Easy managed DNS connection.",
    "enabled": false,
    "name": "DNS Made Easy",
    "provider": "dnsmadeeasy",
    "type": "dns",
    "avatar": [
      {
        "handle": {},
        "src": "data:image/png;base64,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",
        "directory": "/",
        "path": "/",
        "pathname": "/img-1.png",
        "content-type": "image/png",
        "id": "/img-1.png",
        "size": 6452
      }
    ],
    "icon": "/assets/images/providers/.svg",
    "apiKey": "",
    "secretKey": "",
    "UUID": "01a24cb43a6975e9adef421bc4d273fc",
    "_id": "01a24cb43a6975e9adef421bc4d273fc",
    "uuid": "01a24cb43a6975e9adef421bc4d273fc",
    "headers": {}
  },
  {
    "description": "easyDNS managed DNS connection.",
    "enabled": false,
    "name": "easyDNS",
    "provider": "easydns",
    "type": "dns",
    "icon": "/assets/images/providers/easydns.svg",
    "apiKey": "",
    "userToken": "",
    "UUID": "01a24cb43a69790590dd6f904ab94d0d",
    "_id": "01a24cb43a69790590dd6f904ab94d0d",
    "uuid": "01a24cb43a69790590dd6f904ab94d0d",
    "headers": {}
  },
  {
    "description": "ClouDNS managed DNS connection.",
    "enabled": false,
    "name": "ClouDNS",
    "provider": "cloudns",
    "type": "dns",
    "icon": "/assets/images/providers/cloudns.svg",
    "authId": "",
    "authPassword": "",
    "UUID": "01a24cb43a697a129b8d6e35cc5daf53",
    "_id": "01a24cb43a697a129b8d6e35cc5daf53",
    "uuid": "01a24cb43a697a129b8d6e35cc5daf53",
    "headers": {}
  }
]
};

export default seedApisPayload;
