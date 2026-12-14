/* Provider configuration records synchronized from seedCoCreateDB/apis.json. */
export const seedApisPayload = {
  execute: 'db.object.update',
  array: 'apis',
  upsert: true,
  object: [
  {
    "name": "aws",
    "type": "cloud",
    "provider": "aws",
    "enabled": true,
    "description": "Amazon Web Services (AWS) infrastructure API configuration leveraging $kms.security.signHmac and $concat primitives for request signature authorization.",
    "headers": {
      "Authorization": {
        "$concat": [
          [
            "AWS4-HMAC-SHA256 Credential=",
            "$apiConfig.secretAccessKey",
            ", Signature=",
            {
              "$kms.security.signHmac": {
                "payload": "$apiConfig.secretAccessKey",
                "secret": "$apiConfig.secretAccessKey",
                "algorithm": "sha256",
                "digest": "hex"
              }
            }
          ]
        ]
      },
      "content-type": "application/x-amz-json-1.1"
    },
    "url": "https://amazonaws.com",
    "accessKeyId": "",
    "secretAccessKey": "",
    "icon": "/assets/images/providers/aws.svg",
    "key": "",
    "status": "active",
    "UUID": "01a24cb43a697ad2be309cd0ee1d4c16",
    "_id": "01a24cb43a697ad2be309cd0ee1d4c16",
    "uuid": "01a24cb43a697ad2be309cd0ee1d4c16"
  },
  {
    "description": "Google Cloud Platform (GCP) REST API integration using $kms.security.generateJWT for OAuth 2.0 client assertion authorization.",
    "headers": {
      "Authorization": {
        "$concat": [
          [
            "Bearer ",
            {
              "$kms.security.generateJWT": {
                "header": {
                  "alg": "RS256",
                  "typ": "JWT"
                },
                "payload": {
                  "iss": "gcp-service-account@project.iam.gserviceaccount.com",
                  "sub": "gcp-service-account@project.iam.gserviceaccount.com",
                  "aud": "https://oauth2.googleapis.com/token",
                  "scope": "https://www.googleapis.com/auth/cloud-platform"
                }
              }
            }
          ]
        ]
      },
      "content-type": "application/json"
    },
    "name": "gcp",
    "url": "https://compute.googleapis.com/compute/v1",
    "enabled": true,
    "provider": "gcp",
    "clientEmail": "",
    "privateKey": "",
    "projectId": "",
    "type": "cloud",
    "icon": "/assets/images/providers/gcp.svg",
    "key": "",
    "status": "active",
    "UUID": "01a24cb43a6979bea72b15d3effe7dd5",
    "_id": "01a24cb43a6979bea72b15d3effe7dd5",
    "uuid": "01a24cb43a6979bea72b15d3effe7dd5"
  },
  {
    "description": "Microsoft Azure Resource Manager REST API utilizing standard Bearer token header resolution.",
    "headers": {
      "Authorization": {
        "$concat": [
          [
            "Bearer ",
            "$apiConfig.accessToken"
          ]
        ]
      },
      "content-type": "application/json"
    },
    "name": "azure",
    "url": "https://management.azure.com",
    "enabled": true,
    "provider": "azure",
    "resourceGroup": "",
    "subscriptionId": "",
    "accessToken": "",
    "type": "cloud",
    "icon": "/assets/images/providers/.svg",
    "key": "",
    "status": "active",
    "UUID": "01a24cb43a69760ea4a47639522dc053",
    "_id": "01a24cb43a69760ea4a47639522dc053",
    "uuid": "01a24cb43a69760ea4a47639522dc053"
  },
  {
    "description": "DigitalOcean v2 REST API configuration for managing Droplets, Kubernetes, and cloud networking.",
    "headers": {
      "Authorization": {
        "$concat": [
          [
            "Bearer ",
            "$apiConfig.token"
          ]
        ]
      },
      "content-type": "application/json"
    },
    "name": "digitalocean",
    "url": "https://api.digitalocean.com/v2",
    "enabled": true,
    "provider": "digitalocean",
    "token": "",
    "type": "cloud",
    "icon": "/assets/images/providers/digitalocean.svg",
    "key": "",
    "status": "active",
    "UUID": "01a24cb43a697c518bae31874e85e0d8",
    "_id": "01a24cb43a697c518bae31874e85e0d8",
    "uuid": "01a24cb43a697c518bae31874e85e0d8"
  },
  {
    "description": "Oracle Cloud Infrastructure (OCI) Core Services API integration using $kms.security.signHmac for signature header generation.",
    "headers": {
      "Authorization": {
        "$concat": [
          [
            "Signature algorithm=\"hmac-sha256\",headers=\"date (request-target) host\",signature=",
            {
              "$kms.security.signHmac": {
                "payload": "$apiConfig.privateKey",
                "secret": "$apiConfig.privateKey",
                "algorithm": "sha256",
                "digest": "base64"
              }
            }
          ]
        ]
      },
      "content-type": "application/json"
    },
    "name": "oci",
    "url": "https://iaas.us-ashburn-1.oraclecloud.com/20160918",
    "compartmentId": "",
    "enabled": true,
    "provider": "oci",
    "fingerprint": "",
    "privateKey": "",
    "tenancyId": "",
    "userId": "",
    "type": "cloud",
    "icon": "/assets/images/providers/oci.svg",
    "key": "",
    "status": "active",
    "UUID": "01a24cb43a697b25a846b8436e3a9bd1",
    "_id": "01a24cb43a697b25a846b8436e3a9bd1",
    "uuid": "01a24cb43a697b25a846b8436e3a9bd1"
  },
  {
    "description": "Hetzner Cloud v1 API pipeline for managing cloud server instances and network infrastructure.",
    "headers": {
      "Authorization": {
        "$concat": [
          [
            "Bearer ",
            "$apiConfig.token"
          ]
        ]
      },
      "content-type": "application/json"
    },
    "name": "hetzner",
    "url": "https://api.hetzner.cloud/v1",
    "enabled": true,
    "provider": "hetzner",
    "token": "",
    "type": "cloud",
    "icon": "/assets/images/providers/hetzner.svg",
    "key": "",
    "status": "active",
    "UUID": "01a24cb43a697f61b01da0a24d351180",
    "_id": "01a24cb43a697f61b01da0a24d351180",
    "uuid": "01a24cb43a697f61b01da0a24d351180"
  },
  {
    "description": "Vultr Cloud Platform API v2. Utilizes both API-Key and standard Bearer token authorization headers.",
    "headers": {
      "Authorization": {
        "$concat": [
          [
            "Bearer ",
            "$apiConfig.apiKey"
          ]
        ]
      },
      "API-Key": "$apiConfig.apiKey",
      "content-type": "application/json"
    },
    "name": "vultr",
    "url": "https://api.vultr.com/v2",
    "enabled": true,
    "provider": "vultr",
    "apiKey": "",
    "type": "cloud",
    "icon": "/assets/images/providers/vultr.svg",
    "key": "",
    "status": "active",
    "UUID": "01a24cb43a697eebad7ffe0fe5659cb3",
    "_id": "01a24cb43a697eebad7ffe0fe5659cb3",
    "uuid": "01a24cb43a697eebad7ffe0fe5659cb3"
  },
  {
    "description": "Equinix Metal Bare Metal Cloud API v1 utilizing dedicated X-Auth-Token header authentication.",
    "headers": {
      "X-Auth-Token": "$apiConfig.token",
      "Accept": "application/json",
      "content-type": "application/json"
    },
    "name": "equinix",
    "url": "https://api.equinix.com/metal/v1",
    "enabled": true,
    "projectId": "",
    "provider": "equinix",
    "token": "",
    "type": "cloud",
    "icon": "/assets/images/providers/equinix.svg",
    "key": "",
    "status": "active",
    "UUID": "01a24cb43a697449bf76e6f876fee112",
    "_id": "01a24cb43a697449bf76e6f876fee112",
    "uuid": "01a24cb43a697449bf76e6f876fee112"
  }
]
};

export default seedApisPayload;
