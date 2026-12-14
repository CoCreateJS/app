import { addHttpExecution } from './httpExecution.js';

const records = [
  {
    "source": {
      "apiId": "01a24cb43a6979bea72b15d3effe7dd5",
      "data": {
        "name": "$payload.data.id",
        "machineType": {
          "$concat": [
            [
              "zones/",
              {
                "$null": [
                  "$payload.data.zone",
                  "$payload.data.region"
                ]
              },
              "/machineTypes/",
              "$payload.data.type"
            ]
          ]
        },
        "tags": {
          "items": [
            "http-server",
            "https-server"
          ]
        },
        "disks": [
          {
            "boot": true,
            "autoDelete": true,
            "initializeParams": {
              "sourceImage": "projects/ubuntu-os-cloud/global/images/family/ubuntu-2404-lts"
            }
          }
        ],
        "networkInterfaces": [
          {
            "network": "global/networks/default"
          }
        ],
        "metadata": {
          "items": [
            {
              "key": "startup-script",
              "value": "$bootstrapScript"
            }
          ]
        }
      },
      "description": "Launches a Google Compute Engine VM instance in the specified GCP zone.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/compute/v1/projects/",
            {
              "$null": [
                "$payload.data.project",
                "$apiConfig.projectId"
              ]
            },
            "/zones/",
            {
              "$null": [
                "$payload.data.zone",
                "$payload.data.region"
              ]
            },
            "/instances"
          ]
        ]
      },
      "method": "post",
      "name": "create-instance",
      "actions": {
        "storageId": {
          "$if.$payload.data.storage.$type": {
            "string": {
              "$if.$payload.data.storage.$regex": {
                "\\S": {
                  "$payload.data.storage.trim": []
                },
                "$else": {
                  "$throw": "create-instance requires a storage API record ID."
                }
              }
            },
            "$else": {
              "$throw": "create-instance requires a storage API record ID."
            }
          }
        },
        "storageResponse": {
          "$crud.send": {
            "method": "object.read",
            "array": "apis",
            "filter": {
              "query": {
                "type": "storage",
                "enabled": true
              },
              "key": {
                "avatar": 0,
                "icon": 0,
                "type": 0,
                "headers": 0,
                "url": 0,
                "description": 0,
                "enabled": 0,
                "created": 0,
                "deleted": 0,
                "permissions": 0,
                "organizationId": 0,
                "pricing": 0
              },
              "limit": 1
            }
          }
        },
        "storageConfig": {
          "$if.$storageResponse.error.length.$gt": {
            "0": {
              "$throw": "Unable to read the selected storage API record."
            },
            "$else": {
              "$if.$storageResponse.object.0.$exists": {
                "$true": "$storageResponse.object.0",
                "$else": {
                  "$throw": "The selected enabled storage API record is unavailable."
                }
              }
            }
          }
        },
        "storageName": {
          "$if.$storageConfig.name.$type": {
            "string": {
              "$if.$storageConfig.name.$regex": {
                "\\S": {
                  "$storageConfig.name.trim": []
                },
                "$else": {
                  "$throw": "The storage API record requires a name."
                }
              }
            },
            "$else": {
              "$throw": "The storage API record requires a name."
            }
          }
        },
        "storageProvider": {
          "$if.$storageConfig.provider.$type": {
            "string": {
              "$if.$storageConfig.provider.$regex": {
                "\\S": {
                  "$storageConfig.provider.trim": []
                },
                "$else": {
                  "$throw": "The storage API record requires a provider."
                }
              }
            },
            "$else": {
              "$throw": "The storage API record requires a provider."
            }
          }
        },
        "storageBytes": {
          "$Buffer.from": [
            {
              "$JSON.stringify": "$storageConfig"
            },
            "utf8"
          ]
        },
        "storageBase64": {
          "$storageBytes.toString": "base64"
        },
        "bootstrapConfig": {
          "organizationId": "$payload.organizationId",
          "host": "$payload.data.host",
          "storage": "$storageConfig"
        },
        "bootstrapConfigBytes": {
          "$Buffer.from": [
            {
              "$JSON.stringify": "$bootstrapConfig"
            },
            "utf8"
          ]
        },
        "bootstrapConfigBase64": {
          "$bootstrapConfigBytes.toString": "base64"
        },
        "bootstrapScript": {
          "$astAsync": "$payload.data.startupScript"
        },
        "bootstrapScriptBytes": {
          "$Buffer.from": [
            "$bootstrapScript",
            "utf8"
          ]
        },
        "bootstrapScriptBase64": {
          "$bootstrapScriptBytes.toString": "base64"
        }
      },
      "api_id": "01a24cb43a6979bea72b15d3effe7dd5",
      "_id": "65f8cb447b39a3c1a8904e16"
    },
    "apiName": "gcp"
  },
  {
    "source": {
      "apiId": "01a24cb43a6979bea72b15d3effe7dd5",
      "description": "Deletes specified Google Compute Engine VM instance.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/compute/v1/projects/",
            {
              "$null": [
                "$payload.data.project",
                "$apiConfig.projectId"
              ]
            },
            "/zones/",
            {
              "$null": [
                "$payload.data.zone",
                "$payload.data.region"
              ]
            },
            "/instances/",
            "$payload.data.id"
          ]
        ]
      },
      "method": "delete",
      "name": "delete-instance",
      "api_id": "01a24cb43a6979bea72b15d3effe7dd5",
      "_id": "65f8cb447b39a3c1a8904e17"
    },
    "apiName": "gcp"
  },
  {
    "source": {
      "actions": {
        "storageId": {
          "$if.$payload.data.storage.$type": {
            "string": {
              "$if.$payload.data.storage.$regex": {
                "\\S": {
                  "$payload.data.storage.trim": []
                },
                "$else": {
                  "$throw": "create-instance requires a storage API record ID."
                }
              }
            },
            "$else": {
              "$throw": "create-instance requires a storage API record ID."
            }
          }
        },
        "storageResponse": {
          "$crud.send": {
            "method": "object.read",
            "array": "apis",
            "filter": {
              "query": {
                "type": "storage",
                "enabled": true
              },
              "key": {
                "avatar": 0,
                "icon": 0,
                "type": 0,
                "headers": 0,
                "url": 0,
                "description": 0,
                "enabled": 0,
                "created": 0,
                "deleted": 0,
                "permissions": 0,
                "organizationId": 0,
                "pricing": 0
              },
              "limit": 1
            }
          }
        },
        "storageConfig": {
          "$if.$storageResponse.error.length.$gt": {
            "0": {
              "$throw": "Unable to read the selected storage API record."
            },
            "$else": {
              "$if.$storageResponse.object.0.$exists": {
                "$true": "$storageResponse.object.0",
                "$else": {
                  "$throw": "The selected enabled storage API record is unavailable."
                }
              }
            }
          }
        },
        "storageName": {
          "$if.$storageConfig.name.$type": {
            "string": {
              "$if.$storageConfig.name.$regex": {
                "\\S": {
                  "$storageConfig.name.trim": []
                },
                "$else": {
                  "$throw": "The storage API record requires a name."
                }
              }
            },
            "$else": {
              "$throw": "The storage API record requires a name."
            }
          }
        },
        "storageProvider": {
          "$if.$storageConfig.provider.$type": {
            "string": {
              "$if.$storageConfig.provider.$regex": {
                "\\S": {
                  "$storageConfig.provider.trim": []
                },
                "$else": {
                  "$throw": "The storage API record requires a provider."
                }
              }
            },
            "$else": {
              "$throw": "The storage API record requires a provider."
            }
          }
        },
        "storageBytes": {
          "$Buffer.from": [
            {
              "$JSON.stringify": "$storageConfig"
            },
            "utf8"
          ]
        },
        "storageBase64": {
          "$storageBytes.toString": "base64"
        },
        "bootstrapConfig": {
          "organizationId": "$payload.organizationId",
          "host": "$payload.data.host",
          "storage": "$storageConfig"
        },
        "bootstrapConfigBytes": {
          "$Buffer.from": [
            {
              "$JSON.stringify": "$bootstrapConfig"
            },
            "utf8"
          ]
        },
        "bootstrapConfigBase64": {
          "$bootstrapConfigBytes.toString": "base64"
        },
        "bootstrapScript": {
          "$astAsync": "$payload.data.startupScript"
        },
        "bootstrapScriptBytes": {
          "$Buffer.from": [
            "$bootstrapScript",
            "utf8"
          ]
        },
        "bootstrapScriptBase64": {
          "$bootstrapScriptBytes.toString": "base64"
        },
        "existingNsg": {
          "url": "$apiConfig.url",
          "endpoint": "/networkSecurityGroups",
          "method": "get",
          "requestBaseUrl": "$url",
          "requestUrl": {
            "$URL": [
              "$endpoint",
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
                "$apiConfig.headers",
                "$headers",
                {
                  "Content-Type": "application/json"
                }
              ]
            }
          },
          "apiUpstream": {
            "$server.fetch": [
              "$requestUrl",
              "$requestOptions"
            ]
          },
          "apiResponseText": {
            "$apiUpstream.text": []
          },
          "data": {
            "$if.$apiResponseText.$type": {
              "string": {
                "$if.$apiResponseText.$regex": {
                  "\\S": {
                    "$JSON.parse": "$apiResponseText"
                  },
                  "$else": null
                }
              },
              "$else": null
            }
          }
        },
        "createdNsg": {
          "$if.$existingNsg.data.$eq": {
            "$null": {
              "url": "$apiConfig.url",
              "endpoint": "/networkSecurityGroups",
              "method": "post",
              "requestBaseUrl": "$url",
              "requestUrl": {
                "$URL": [
                  "$endpoint",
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
                    "$apiConfig.headers",
                    "$headers",
                    {
                      "Content-Type": "application/json"
                    }
                  ]
                },
                "body": {
                  "$JSON.stringify": {
                    "location": "$payload.data.region",
                    "resourceGroup": {
                      "$null": [
                        "$payload.data.resourceGroup",
                        "$apiConfig.resourceGroup",
                        "default-rg"
                      ]
                    },
                    "name": "cocreate-nsg",
                    "securityRules": [
                      {
                        "name": "allow-http",
                        "protocol": "Tcp",
                        "access": "Allow",
                        "direction": "Inbound",
                        "sourceAddressPrefix": "*",
                        "sourcePortRange": "*",
                        "destinationAddressPrefix": "*",
                        "destinationPortRange": "80",
                        "priority": 100
                      },
                      {
                        "name": "allow-https",
                        "protocol": "Tcp",
                        "access": "Allow",
                        "direction": "Inbound",
                        "sourceAddressPrefix": "*",
                        "sourcePortRange": "*",
                        "destinationAddressPrefix": "*",
                        "destinationPortRange": "443",
                        "priority": 110
                      }
                    ]
                  }
                }
              },
              "apiUpstream": {
                "$server.fetch": [
                  "$requestUrl",
                  "$requestOptions"
                ]
              },
              "apiResponseText": {
                "$apiUpstream.text": []
              },
              "data": {
                "$if.$apiResponseText.$type": {
                  "string": {
                    "$if.$apiResponseText.$regex": {
                      "\\S": {
                        "$JSON.parse": "$apiResponseText"
                      },
                      "$else": null
                    }
                  },
                  "$else": null
                }
              }
            }
          }
        }
      },
      "apiId": "01a24cb43a69760ea4a47639522dc053",
      "data": {
        "location": "$payload.data.region",
        "properties": {
          "hardwareProfile": {
            "vmSize": "$payload.data.type"
          },
          "networkProfile": {
            "networkInterfaces": [
              {
                "id": "$payload.data.networkInterfaceId",
                "properties": {
                  "networkSecurityGroup": {
                    "id": {
                      "$null": [
                        "$payload.data.securityGroupId",
                        "$actions.existingNsg.data.id",
                        "$actions.createdNsg.data.id"
                      ]
                    }
                  }
                }
              }
            ]
          },
          "storageProfile": {
            "imageReference": {
              "publisher": "Canonical",
              "offer": "ubuntu-24_04-lts",
              "sku": "server",
              "version": "latest"
            }
          },
          "osProfile": {
            "computerName": "$payload.data.id",
            "customData": "$bootstrapScriptBase64"
          }
        }
      },
      "description": "Creates or updates an Azure Virtual Machine resource within a resource group.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/subscriptions/",
            {
              "$null": [
                "$payload.data.subscriptionId",
                "$apiConfig.subscriptionId"
              ]
            },
            "/resourceGroups/",
            {
              "$null": [
                "$payload.data.resourceGroup",
                "$apiConfig.resourceGroup",
                "default-rg"
              ]
            },
            "/providers/Microsoft.Compute/virtualMachines/",
            "$payload.data.id",
            "?api-version=2023-09-01"
          ]
        ]
      },
      "method": "put",
      "name": "create-instance",
      "api_id": "01a24cb43a69760ea4a47639522dc053",
      "_id": "65f8cb447b39a3c1a8904e18"
    },
    "apiName": "azure"
  },
  {
    "source": {
      "apiId": "01a24cb43a69760ea4a47639522dc053",
      "description": "Deallocates and deletes an Azure Virtual Machine.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/subscriptions/",
            {
              "$null": [
                "$payload.data.subscriptionId",
                "$apiConfig.subscriptionId"
              ]
            },
            "/resourceGroups/",
            {
              "$null": [
                "$payload.data.resourceGroup",
                "$apiConfig.resourceGroup",
                "default-rg"
              ]
            },
            "/providers/Microsoft.Compute/virtualMachines/",
            "$payload.data.id",
            "?api-version=2023-09-01"
          ]
        ]
      },
      "method": "delete",
      "name": "delete-instance",
      "api_id": "01a24cb43a69760ea4a47639522dc053",
      "_id": "65f8cb447b39a3c1a8904e19"
    },
    "apiName": "azure"
  },
  {
    "source": {
      "apiId": "01a24cb43a697c518bae31874e85e0d8",
      "data": {
        "name": {
          "$null": [
            "$payload.data.id",
            "$payload.data.name"
          ]
        },
        "region": "$payload.data.region",
        "size": "$payload.data.type",
        "image": "ubuntu-24-04-x64",
        "user_data": "$bootstrapScript"
      },
      "description": "Spins up a new DigitalOcean Droplet compute instance.",
      "enabled": true,
      "endpoint": "/v2/droplets",
      "method": "post",
      "name": "create-instance",
      "actions": {
        "storageId": {
          "$if.$payload.data.storage.$type": {
            "string": {
              "$if.$payload.data.storage.$regex": {
                "\\S": {
                  "$payload.data.storage.trim": []
                },
                "$else": {
                  "$throw": "create-instance requires a storage API record ID."
                }
              }
            },
            "$else": {
              "$throw": "create-instance requires a storage API record ID."
            }
          }
        },
        "storageResponse": {
          "$crud.send": {
            "method": "object.read",
            "array": "apis",
            "filter": {
              "query": {
                "type": "storage",
                "enabled": true
              },
              "key": {
                "avatar": 0,
                "icon": 0,
                "type": 0,
                "headers": 0,
                "url": 0,
                "description": 0,
                "enabled": 0,
                "created": 0,
                "deleted": 0,
                "permissions": 0,
                "organizationId": 0,
                "pricing": 0
              },
              "limit": 1
            }
          }
        },
        "storageConfig": {
          "$if.$storageResponse.error.length.$gt": {
            "0": {
              "$throw": "Unable to read the selected storage API record."
            },
            "$else": {
              "$if.$storageResponse.object.0.$exists": {
                "$true": "$storageResponse.object.0",
                "$else": {
                  "$throw": "The selected enabled storage API record is unavailable."
                }
              }
            }
          }
        },
        "storageName": {
          "$if.$storageConfig.name.$type": {
            "string": {
              "$if.$storageConfig.name.$regex": {
                "\\S": {
                  "$storageConfig.name.trim": []
                },
                "$else": {
                  "$throw": "The storage API record requires a name."
                }
              }
            },
            "$else": {
              "$throw": "The storage API record requires a name."
            }
          }
        },
        "storageProvider": {
          "$if.$storageConfig.provider.$type": {
            "string": {
              "$if.$storageConfig.provider.$regex": {
                "\\S": {
                  "$storageConfig.provider.trim": []
                },
                "$else": {
                  "$throw": "The storage API record requires a provider."
                }
              }
            },
            "$else": {
              "$throw": "The storage API record requires a provider."
            }
          }
        },
        "storageBytes": {
          "$Buffer.from": [
            {
              "$JSON.stringify": "$storageConfig"
            },
            "utf8"
          ]
        },
        "storageBase64": {
          "$storageBytes.toString": "base64"
        },
        "bootstrapConfig": {
          "organizationId": "$payload.organizationId",
          "host": "$payload.data.host",
          "storage": "$storageConfig"
        },
        "bootstrapConfigBytes": {
          "$Buffer.from": [
            {
              "$JSON.stringify": "$bootstrapConfig"
            },
            "utf8"
          ]
        },
        "bootstrapConfigBase64": {
          "$bootstrapConfigBytes.toString": "base64"
        },
        "bootstrapScript": {
          "$astAsync": "$payload.data.startupScript"
        },
        "bootstrapScriptBytes": {
          "$Buffer.from": [
            "$bootstrapScript",
            "utf8"
          ]
        },
        "bootstrapScriptBase64": {
          "$bootstrapScriptBytes.toString": "base64"
        }
      },
      "api_id": "01a24cb43a697c518bae31874e85e0d8",
      "_id": "65f8cb447b39a3c1a8904e1a"
    },
    "apiName": "digitalocean"
  },
  {
    "source": {
      "apiId": "01a24cb43a697c518bae31874e85e0d8",
      "description": "Destroys a DigitalOcean Droplet instance by ID.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/v2/droplets/",
            "$payload.data.id"
          ]
        ]
      },
      "method": "delete",
      "name": "delete-instance",
      "api_id": "01a24cb43a697c518bae31874e85e0d8",
      "_id": "65f8cb447b39a3c1a8904e1b"
    },
    "apiName": "digitalocean"
  },
  {
    "source": {
      "actions": {
        "storageId": {
          "$if.$payload.data.storage.$type": {
            "string": {
              "$if.$payload.data.storage.$regex": {
                "\\S": {
                  "$payload.data.storage.trim": []
                },
                "$else": {
                  "$throw": "create-instance requires a storage API record ID."
                }
              }
            },
            "$else": {
              "$throw": "create-instance requires a storage API record ID."
            }
          }
        },
        "storageResponse": {
          "$crud.send": {
            "method": "object.read",
            "array": "apis",
            "filter": {
              "query": {
                "type": "storage",
                "enabled": true
              },
              "key": {
                "avatar": 0,
                "icon": 0,
                "type": 0,
                "headers": 0,
                "url": 0,
                "description": 0,
                "enabled": 0,
                "created": 0,
                "deleted": 0,
                "permissions": 0,
                "organizationId": 0,
                "pricing": 0
              },
              "limit": 1
            }
          }
        },
        "storageConfig": {
          "$if.$storageResponse.error.length.$gt": {
            "0": {
              "$throw": "Unable to read the selected storage API record."
            },
            "$else": {
              "$if.$storageResponse.object.0.$exists": {
                "$true": "$storageResponse.object.0",
                "$else": {
                  "$throw": "The selected enabled storage API record is unavailable."
                }
              }
            }
          }
        },
        "storageName": {
          "$if.$storageConfig.name.$type": {
            "string": {
              "$if.$storageConfig.name.$regex": {
                "\\S": {
                  "$storageConfig.name.trim": []
                },
                "$else": {
                  "$throw": "The storage API record requires a name."
                }
              }
            },
            "$else": {
              "$throw": "The storage API record requires a name."
            }
          }
        },
        "storageProvider": {
          "$if.$storageConfig.provider.$type": {
            "string": {
              "$if.$storageConfig.provider.$regex": {
                "\\S": {
                  "$storageConfig.provider.trim": []
                },
                "$else": {
                  "$throw": "The storage API record requires a provider."
                }
              }
            },
            "$else": {
              "$throw": "The storage API record requires a provider."
            }
          }
        },
        "storageBytes": {
          "$Buffer.from": [
            {
              "$JSON.stringify": "$storageConfig"
            },
            "utf8"
          ]
        },
        "storageBase64": {
          "$storageBytes.toString": "base64"
        },
        "bootstrapConfig": {
          "organizationId": "$payload.organizationId",
          "host": "$payload.data.host",
          "storage": "$storageConfig"
        },
        "bootstrapConfigBytes": {
          "$Buffer.from": [
            {
              "$JSON.stringify": "$bootstrapConfig"
            },
            "utf8"
          ]
        },
        "bootstrapConfigBase64": {
          "$bootstrapConfigBytes.toString": "base64"
        },
        "bootstrapScript": {
          "$astAsync": "$payload.data.startupScript"
        },
        "bootstrapScriptBytes": {
          "$Buffer.from": [
            "$bootstrapScript",
            "utf8"
          ]
        },
        "bootstrapScriptBase64": {
          "$bootstrapScriptBytes.toString": "base64"
        },
        "existingOciNsg": {
          "url": "$apiConfig.url",
          "endpoint": "/20160918/networkSecurityGroups",
          "method": "get",
          "requestBaseUrl": "$url",
          "requestUrl": {
            "$URL": [
              "$endpoint",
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
                "$apiConfig.headers",
                "$headers",
                {
                  "Content-Type": "application/json"
                }
              ]
            }
          },
          "apiUpstream": {
            "$server.fetch": [
              "$requestUrl",
              "$requestOptions"
            ]
          },
          "apiResponseText": {
            "$apiUpstream.text": []
          },
          "data": {
            "$if.$apiResponseText.$type": {
              "string": {
                "$if.$apiResponseText.$regex": {
                  "\\S": {
                    "$JSON.parse": "$apiResponseText"
                  },
                  "$else": null
                }
              },
              "$else": null
            }
          }
        },
        "createdOciNsg": {
          "$if.$existingOciNsg.data.$eq": {
            "$null": {
              "url": "$apiConfig.url",
              "endpoint": "/20160918/networkSecurityGroups",
              "method": "post",
              "requestBaseUrl": "$url",
              "requestUrl": {
                "$URL": [
                  "$endpoint",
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
                    "$apiConfig.headers",
                    "$headers",
                    {
                      "Content-Type": "application/json"
                    }
                  ]
                },
                "body": {
                  "$JSON.stringify": {
                    "compartmentId": {
                      "$null": [
                        "$payload.data.compartmentId",
                        "$apiConfig.compartmentId"
                      ]
                    },
                    "displayName": "cocreate-nsg",
                    "rules": [
                      {
                        "direction": "INGRESS",
                        "protocol": "6",
                        "tcpOptions": {
                          "destinationPortRange": {
                            "min": 80,
                            "max": 80
                          }
                        },
                        "source": "0.0.0.0/0"
                      },
                      {
                        "direction": "INGRESS",
                        "protocol": "6",
                        "tcpOptions": {
                          "destinationPortRange": {
                            "min": 443,
                            "max": 443
                          }
                        },
                        "source": "0.0.0.0/0"
                      }
                    ]
                  }
                }
              },
              "apiUpstream": {
                "$server.fetch": [
                  "$requestUrl",
                  "$requestOptions"
                ]
              },
              "apiResponseText": {
                "$apiUpstream.text": []
              },
              "data": {
                "$if.$apiResponseText.$type": {
                  "string": {
                    "$if.$apiResponseText.$regex": {
                      "\\S": {
                        "$JSON.parse": "$apiResponseText"
                      },
                      "$else": null
                    }
                  },
                  "$else": null
                }
              }
            }
          }
        }
      },
      "apiId": "01a24cb43a697b25a846b8436e3a9bd1",
      "data": {
        "compartmentId": {
          "$null": [
            "$payload.data.compartmentId",
            "$apiConfig.compartmentId"
          ]
        },
        "availabilityDomain": {
          "$null": [
            "$payload.data.availabilityDomain",
            "$apiConfig.availabilityDomain"
          ]
        },
        "shape": "$payload.data.type",
        "displayName": "$payload.data.id",
        "createVnicDetails": {
          "nsgIds": [
            {
              "$null": [
                "$payload.data.securityGroupId",
                "$actions.existingOciNsg.data.id",
                "$actions.createdOciNsg.data.id"
              ]
            }
          ]
        },
        "metadata": {
          "user_data": "$bootstrapScriptBase64"
        }
      },
      "description": "Launches a new compute instance on Oracle Cloud Infrastructure (OCI).",
      "enabled": true,
      "endpoint": "/20160918/instances",
      "method": "post",
      "name": "create-instance",
      "api_id": "01a24cb43a697b25a846b8436e3a9bd1",
      "_id": "65f8cb447b39a3c1a8904e1c"
    },
    "apiName": "oci"
  },
  {
    "source": {
      "apiId": "01a24cb43a697b25a846b8436e3a9bd1",
      "description": "Terminates an Oracle Cloud Infrastructure instance.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/20160918/instances/",
            "$payload.data.id"
          ]
        ]
      },
      "method": "delete",
      "name": "delete-instance",
      "api_id": "01a24cb43a697b25a846b8436e3a9bd1",
      "_id": "65f8cb447b39a3c1a8904e1d"
    },
    "apiName": "oci"
  },
  {
    "source": {
      "apiId": "01a24cb43a697f61b01da0a24d351180",
      "data": {
        "name": "$payload.data.id",
        "server_type": "$payload.data.type",
        "location": "$payload.data.region",
        "image": "ubuntu-24.04",
        "user_data": "$bootstrapScript"
      },
      "description": "Creates a new Hetzner Cloud server instance.",
      "enabled": true,
      "endpoint": "/v1/servers",
      "method": "post",
      "name": "create-instance",
      "actions": {
        "storageId": {
          "$if.$payload.data.storage.$type": {
            "string": {
              "$if.$payload.data.storage.$regex": {
                "\\S": {
                  "$payload.data.storage.trim": []
                },
                "$else": {
                  "$throw": "create-instance requires a storage API record ID."
                }
              }
            },
            "$else": {
              "$throw": "create-instance requires a storage API record ID."
            }
          }
        },
        "storageResponse": {
          "$crud.send": {
            "method": "object.read",
            "array": "apis",
            "filter": {
              "query": {
                "type": "storage",
                "enabled": true
              },
              "key": {
                "avatar": 0,
                "icon": 0,
                "type": 0,
                "headers": 0,
                "url": 0,
                "description": 0,
                "enabled": 0,
                "created": 0,
                "deleted": 0,
                "permissions": 0,
                "organizationId": 0,
                "pricing": 0
              },
              "limit": 1
            }
          }
        },
        "storageConfig": {
          "$if.$storageResponse.error.length.$gt": {
            "0": {
              "$throw": "Unable to read the selected storage API record."
            },
            "$else": {
              "$if.$storageResponse.object.0.$exists": {
                "$true": "$storageResponse.object.0",
                "$else": {
                  "$throw": "The selected enabled storage API record is unavailable."
                }
              }
            }
          }
        },
        "storageName": {
          "$if.$storageConfig.name.$type": {
            "string": {
              "$if.$storageConfig.name.$regex": {
                "\\S": {
                  "$storageConfig.name.trim": []
                },
                "$else": {
                  "$throw": "The storage API record requires a name."
                }
              }
            },
            "$else": {
              "$throw": "The storage API record requires a name."
            }
          }
        },
        "storageProvider": {
          "$if.$storageConfig.provider.$type": {
            "string": {
              "$if.$storageConfig.provider.$regex": {
                "\\S": {
                  "$storageConfig.provider.trim": []
                },
                "$else": {
                  "$throw": "The storage API record requires a provider."
                }
              }
            },
            "$else": {
              "$throw": "The storage API record requires a provider."
            }
          }
        },
        "storageBytes": {
          "$Buffer.from": [
            {
              "$JSON.stringify": "$storageConfig"
            },
            "utf8"
          ]
        },
        "storageBase64": {
          "$storageBytes.toString": "base64"
        },
        "bootstrapConfig": {
          "organizationId": "$payload.organizationId",
          "host": "$payload.data.host",
          "storage": "$storageConfig"
        },
        "bootstrapConfigBytes": {
          "$Buffer.from": [
            {
              "$JSON.stringify": "$bootstrapConfig"
            },
            "utf8"
          ]
        },
        "bootstrapConfigBase64": {
          "$bootstrapConfigBytes.toString": "base64"
        },
        "bootstrapScript": {
          "$astAsync": "$payload.data.startupScript"
        },
        "bootstrapScriptBytes": {
          "$Buffer.from": [
            "$bootstrapScript",
            "utf8"
          ]
        },
        "bootstrapScriptBase64": {
          "$bootstrapScriptBytes.toString": "base64"
        }
      },
      "api_id": "01a24cb43a697f61b01da0a24d351180",
      "_id": "65f8cb447b39a3c1a8904e1e"
    },
    "apiName": "hetzner"
  },
  {
    "source": {
      "apiId": "01a24cb43a697f61b01da0a24d351180",
      "description": "Deletes a Hetzner Cloud server instance.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/v1/servers/",
            "$payload.data.id"
          ]
        ]
      },
      "method": "delete",
      "name": "delete-instance",
      "api_id": "01a24cb43a697f61b01da0a24d351180",
      "_id": "65f8cb447b39a3c1a8904e1f"
    },
    "apiName": "hetzner"
  },
  {
    "source": {
      "apiId": "01a24cb43a697eebad7ffe0fe5659cb3",
      "data": {
        "region": "$payload.data.region",
        "plan": "$payload.data.type",
        "label": "$payload.data.id",
        "os_id": 215,
        "user_data": "$bootstrapScriptBase64"
      },
      "description": "Deploys a new Vultr cloud compute instance.",
      "enabled": true,
      "endpoint": "/v2/instances",
      "method": "post",
      "name": "create-instance",
      "actions": {
        "storageId": {
          "$if.$payload.data.storage.$type": {
            "string": {
              "$if.$payload.data.storage.$regex": {
                "\\S": {
                  "$payload.data.storage.trim": []
                },
                "$else": {
                  "$throw": "create-instance requires a storage API record ID."
                }
              }
            },
            "$else": {
              "$throw": "create-instance requires a storage API record ID."
            }
          }
        },
        "storageResponse": {
          "$crud.send": {
            "method": "object.read",
            "array": "apis",
            "filter": {
              "query": {
                "type": "storage",
                "enabled": true
              },
              "key": {
                "avatar": 0,
                "icon": 0,
                "type": 0,
                "headers": 0,
                "url": 0,
                "description": 0,
                "enabled": 0,
                "created": 0,
                "deleted": 0,
                "permissions": 0,
                "organizationId": 0,
                "pricing": 0
              },
              "limit": 1
            }
          }
        },
        "storageConfig": {
          "$if.$storageResponse.error.length.$gt": {
            "0": {
              "$throw": "Unable to read the selected storage API record."
            },
            "$else": {
              "$if.$storageResponse.object.0.$exists": {
                "$true": "$storageResponse.object.0",
                "$else": {
                  "$throw": "The selected enabled storage API record is unavailable."
                }
              }
            }
          }
        },
        "storageName": {
          "$if.$storageConfig.name.$type": {
            "string": {
              "$if.$storageConfig.name.$regex": {
                "\\S": {
                  "$storageConfig.name.trim": []
                },
                "$else": {
                  "$throw": "The storage API record requires a name."
                }
              }
            },
            "$else": {
              "$throw": "The storage API record requires a name."
            }
          }
        },
        "storageProvider": {
          "$if.$storageConfig.provider.$type": {
            "string": {
              "$if.$storageConfig.provider.$regex": {
                "\\S": {
                  "$storageConfig.provider.trim": []
                },
                "$else": {
                  "$throw": "The storage API record requires a provider."
                }
              }
            },
            "$else": {
              "$throw": "The storage API record requires a provider."
            }
          }
        },
        "storageBytes": {
          "$Buffer.from": [
            {
              "$JSON.stringify": "$storageConfig"
            },
            "utf8"
          ]
        },
        "storageBase64": {
          "$storageBytes.toString": "base64"
        },
        "bootstrapConfig": {
          "organizationId": "$payload.organizationId",
          "host": "$payload.data.host",
          "storage": "$storageConfig"
        },
        "bootstrapConfigBytes": {
          "$Buffer.from": [
            {
              "$JSON.stringify": "$bootstrapConfig"
            },
            "utf8"
          ]
        },
        "bootstrapConfigBase64": {
          "$bootstrapConfigBytes.toString": "base64"
        },
        "bootstrapScript": {
          "$astAsync": "$payload.data.startupScript"
        },
        "bootstrapScriptBytes": {
          "$Buffer.from": [
            "$bootstrapScript",
            "utf8"
          ]
        },
        "bootstrapScriptBase64": {
          "$bootstrapScriptBytes.toString": "base64"
        }
      },
      "api_id": "01a24cb43a697eebad7ffe0fe5659cb3",
      "_id": "65f8cb447b39a3c1a8904e20"
    },
    "apiName": "vultr"
  },
  {
    "source": {
      "apiId": "01a24cb43a697eebad7ffe0fe5659cb3",
      "description": "Halts and destroys a Vultr cloud compute instance.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/v2/instances/",
            "$payload.data.id"
          ]
        ]
      },
      "method": "delete",
      "name": "delete-instance",
      "api_id": "01a24cb43a697eebad7ffe0fe5659cb3",
      "_id": "65f8cb447b39a3c1a8904e21"
    },
    "apiName": "vultr"
  },
  {
    "source": {
      "apiId": "01a24cb43a697449bf76e6f876fee112",
      "data": {
        "hostname": "$payload.data.id",
        "plan": "$payload.data.type",
        "metro": "$payload.data.region",
        "operating_system": "ubuntu_24_04",
        "userdata": "$bootstrapScript"
      },
      "description": "Provisions bare metal compute hardware on Equinix Metal.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/metal/v1/projects/",
            {
              "$null": [
                "$payload.data.projectId",
                "$apiConfig.projectId"
              ]
            },
            "/devices"
          ]
        ]
      },
      "method": "post",
      "name": "create-instance",
      "actions": {
        "storageId": {
          "$if.$payload.data.storage.$type": {
            "string": {
              "$if.$payload.data.storage.$regex": {
                "\\S": {
                  "$payload.data.storage.trim": []
                },
                "$else": {
                  "$throw": "create-instance requires a storage API record ID."
                }
              }
            },
            "$else": {
              "$throw": "create-instance requires a storage API record ID."
            }
          }
        },
        "storageResponse": {
          "$crud.send": {
            "method": "object.read",
            "array": "apis",
            "filter": {
              "query": {
                "type": "storage",
                "enabled": true
              },
              "key": {
                "avatar": 0,
                "icon": 0,
                "type": 0,
                "headers": 0,
                "url": 0,
                "description": 0,
                "enabled": 0,
                "created": 0,
                "deleted": 0,
                "permissions": 0,
                "organizationId": 0,
                "pricing": 0
              },
              "limit": 1
            }
          }
        },
        "storageConfig": {
          "$if.$storageResponse.error.length.$gt": {
            "0": {
              "$throw": "Unable to read the selected storage API record."
            },
            "$else": {
              "$if.$storageResponse.object.0.$exists": {
                "$true": "$storageResponse.object.0",
                "$else": {
                  "$throw": "The selected enabled storage API record is unavailable."
                }
              }
            }
          }
        },
        "storageName": {
          "$if.$storageConfig.name.$type": {
            "string": {
              "$if.$storageConfig.name.$regex": {
                "\\S": {
                  "$storageConfig.name.trim": []
                },
                "$else": {
                  "$throw": "The storage API record requires a name."
                }
              }
            },
            "$else": {
              "$throw": "The storage API record requires a name."
            }
          }
        },
        "storageProvider": {
          "$if.$storageConfig.provider.$type": {
            "string": {
              "$if.$storageConfig.provider.$regex": {
                "\\S": {
                  "$storageConfig.provider.trim": []
                },
                "$else": {
                  "$throw": "The storage API record requires a provider."
                }
              }
            },
            "$else": {
              "$throw": "The storage API record requires a provider."
            }
          }
        },
        "storageBytes": {
          "$Buffer.from": [
            {
              "$JSON.stringify": "$storageConfig"
            },
            "utf8"
          ]
        },
        "storageBase64": {
          "$storageBytes.toString": "base64"
        },
        "bootstrapConfig": {
          "organizationId": "$payload.organizationId",
          "host": "$payload.data.host",
          "storage": "$storageConfig"
        },
        "bootstrapConfigBytes": {
          "$Buffer.from": [
            {
              "$JSON.stringify": "$bootstrapConfig"
            },
            "utf8"
          ]
        },
        "bootstrapConfigBase64": {
          "$bootstrapConfigBytes.toString": "base64"
        },
        "bootstrapScript": {
          "$astAsync": "$payload.data.startupScript"
        },
        "bootstrapScriptBytes": {
          "$Buffer.from": [
            "$bootstrapScript",
            "utf8"
          ]
        },
        "bootstrapScriptBase64": {
          "$bootstrapScriptBytes.toString": "base64"
        }
      },
      "api_id": "01a24cb43a697449bf76e6f876fee112",
      "_id": "65f8cb447b39a3c1a8904e2e"
    },
    "apiName": "equinix"
  },
  {
    "source": {
      "apiId": "01a24cb43a697449bf76e6f876fee112",
      "description": "Deprovisions and deletes an Equinix Metal device.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/metal/v1/devices/",
            "$payload.data.id"
          ]
        ]
      },
      "method": "delete",
      "name": "delete-instance",
      "api_id": "01a24cb43a697449bf76e6f876fee112",
      "_id": "65f8cb447b39a3c1a8904e2f"
    },
    "apiName": "equinix"
  },
  {
    "source": {
      "apiId": "01a24cb43a697857b108f462a5c3e0e0",
      "name": "create-payment-intent",
      "method": "post",
      "endpoint": "/v1/payment_intents",
      "description": "Create a Stripe PaymentIntent for one-time card payments (server-side). Accepts amount (in cents) and optional metadata.",
      "enabled": true,
      "requestTemplate": {
        "amount": "$payload.amount",
        "currency": "usd",
        "payment_method_types": [
          "card"
        ],
        "metadata": "$payload.metadata"
      },
      "api_id": "01a24cb43a697857b108f462a5c3e0e0"
    },
    "apiName": "stripe"
  },
  {
    "source": {
      "apiId": "01a24cb43a6977e8b099db058cef85e6",
      "description": "Verifies the configured Cloudflare API token.",
      "enabled": true,
      "endpoint": "/user/tokens/verify",
      "method": "get",
      "name": "verify-token",
      "api_id": "01a24cb43a6977e8b099db058cef85e6",
      "_id": "65f8cb447b39a3c1a8904e30"
    },
    "apiName": "cloudflare"
  },
  {
    "source": {
      "apiId": "01a24cb43a6977e8b099db058cef85e6",
      "description": "Lists Cloudflare load balancer health monitors.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/accounts/",
            "$apiConfig.accountId",
            "/load_balancers/monitors"
          ]
        ]
      },
      "method": "get",
      "name": "list-monitors",
      "api_id": "01a24cb43a6977e8b099db058cef85e6",
      "_id": "65f8cb447b39a3c1a8904e31"
    },
    "apiName": "cloudflare"
  },
  {
    "source": {
      "apiId": "01a24cb43a6977e8b099db058cef85e6",
      "description": "Creates a Cloudflare load balancer health monitor.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/accounts/",
            "$apiConfig.accountId",
            "/load_balancers/monitors"
          ]
        ]
      },
      "method": "post",
      "name": "create-monitor",
      "api_id": "01a24cb43a6977e8b099db058cef85e6",
      "_id": "65f8cb447b39a3c1a8904e32"
    },
    "apiName": "cloudflare"
  },
  {
    "source": {
      "apiId": "01a24cb43a6977e8b099db058cef85e6",
      "description": "Deletes a Cloudflare load balancer health monitor.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/accounts/",
            "$apiConfig.accountId",
            "/load_balancers/monitors/",
            "$payload.monitorId"
          ]
        ]
      },
      "method": "delete",
      "name": "delete-monitor",
      "api_id": "01a24cb43a6977e8b099db058cef85e6",
      "_id": "65f8cb447b39a3c1a8904e33"
    },
    "apiName": "cloudflare"
  },
  {
    "source": {
      "apiId": "01a24cb43a6977e8b099db058cef85e6",
      "description": "Lists Cloudflare load balancer origin pools.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/accounts/",
            "$apiConfig.accountId",
            "/load_balancers/pools"
          ]
        ]
      },
      "method": "get",
      "name": "list-pools",
      "api_id": "01a24cb43a6977e8b099db058cef85e6",
      "_id": "65f8cb447b39a3c1a8904e34"
    },
    "apiName": "cloudflare"
  },
  {
    "source": {
      "apiId": "01a24cb43a6977e8b099db058cef85e6",
      "description": "Creates a geographically located Cloudflare origin pool by mapping a CoCreate server object.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/accounts/",
            "$apiConfig.accountId",
            "/load_balancers/pools"
          ]
        ]
      },
      "method": "post",
      "name": "create-pool",
      "data": {
        "name": "$payload.data.uuid",
        "description": {
          "$null": [
            "$payload.data.name",
            "$payload.data.uuid"
          ]
        },
        "enabled": true,
        "latitude": "$payload.data.location.latitude",
        "longitude": "$payload.data.location.longitude",
        "minimum_origins": 1,
        "origins": [
          {
            "name": {
              "$null": [
                "$payload.data.name",
                "$payload.data.uuid"
              ]
            },
            "address": "$payload.data.ip",
            "enabled": true
          }
        ]
      },
      "api_id": "01a24cb43a6977e8b099db058cef85e6",
      "_id": "65f8cb447b39a3c1a8904e35"
    },
    "apiName": "cloudflare"
  },
  {
    "source": {
      "apiId": "01a24cb43a6977e8b099db058cef85e6",
      "description": "Updates a Cloudflare origin pool and its server origins.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/accounts/",
            "$apiConfig.accountId",
            "/load_balancers/pools/",
            "$payload.poolId"
          ]
        ]
      },
      "method": "patch",
      "name": "update-pool",
      "api_id": "01a24cb43a6977e8b099db058cef85e6",
      "_id": "65f8cb447b39a3c1a8904e36"
    },
    "apiName": "cloudflare"
  },
  {
    "source": {
      "apiId": "01a24cb43a6977e8b099db058cef85e6",
      "description": "Deletes a Cloudflare load balancer origin pool.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/accounts/",
            "$apiConfig.accountId",
            "/load_balancers/pools/",
            "$payload.poolId"
          ]
        ]
      },
      "method": "delete",
      "name": "delete-pool",
      "api_id": "01a24cb43a6977e8b099db058cef85e6",
      "_id": "65f8cb447b39a3c1a8904e37"
    },
    "apiName": "cloudflare"
  },
  {
    "source": {
      "apiId": "01a24cb43a6977e8b099db058cef85e6",
      "description": "Lists Cloudflare load balancers for the configured zone.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/zones/",
            "$apiConfig.zoneId",
            "/load_balancers"
          ]
        ]
      },
      "method": "get",
      "name": "list-load-balancers",
      "api_id": "01a24cb43a6977e8b099db058cef85e6",
      "_id": "65f8cb447b39a3c1a8904e38"
    },
    "apiName": "cloudflare"
  },
  {
    "source": {
      "apiId": "01a24cb43a6977e8b099db058cef85e6",
      "description": "Creates a proxied Cloudflare load balancer hostname.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/zones/",
            "$apiConfig.zoneId",
            "/load_balancers"
          ]
        ]
      },
      "method": "post",
      "name": "create-load-balancer",
      "api_id": "01a24cb43a6977e8b099db058cef85e6",
      "_id": "65f8cb447b39a3c1a8904e39"
    },
    "apiName": "cloudflare"
  },
  {
    "source": {
      "apiId": "01a24cb43a6977e8b099db058cef85e6",
      "description": "Updates a Cloudflare load balancer configuration.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/zones/",
            "$apiConfig.zoneId",
            "/load_balancers/",
            "$payload.loadBalancerId"
          ]
        ]
      },
      "method": "patch",
      "name": "update-load-balancer",
      "api_id": "01a24cb43a6977e8b099db058cef85e6",
      "_id": "65f8cb447b39a3c1a8904e3a"
    },
    "apiName": "cloudflare"
  },
  {
    "source": {
      "apiId": "01a24cb43a6977e8b099db058cef85e6",
      "description": "Deletes a Cloudflare load balancer.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/zones/",
            "$apiConfig.zoneId",
            "/load_balancers/",
            "$payload.loadBalancerId"
          ]
        ]
      },
      "method": "delete",
      "name": "delete-load-balancer",
      "api_id": "01a24cb43a6977e8b099db058cef85e6",
      "_id": "65f8cb447b39a3c1a8904e3b"
    },
    "apiName": "cloudflare"
  },
  {
    "source": {
      "actions": {
        "credential": {
          "$if.$apiConfig.apiKey.$regex": {
            "\\S": true,
            "$else": {
              "$throw": "The managed-platform API requires a cluster management key."
            }
          }
        },
        "request": {
          "$if.$payload.data.request.$type": {
            "object": "$payload.data.request",
            "$else": {
              "$throw": "A prepared API envelope is required in data.request."
            }
          }
        }
      },
      "apiId": "01a24cb43a69716ea628a5affb487d81",
      "data": "$payload.data.request",
      "description": "POSTs data.request as an API envelope to the managing platform /api path. Parent authorization evaluates the inner request. No direct cloud execution or workflow call occurs here.",
      "enabled": false,
      "endpoint": "/api",
      "method": "post",
      "name": "send-api-request",
      "api_id": "01a24cb43a69716ea628a5affb487d81"
    },
    "apiName": "cocreate-managed-platform"
  },
  {
    "source": {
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
      "api_id": "01a24cb43a69741db0f0a8f12f69a746",
      "_id": "6b0300000000000000000001"
    },
    "apiName": "bunny.net"
  },
  {
    "source": {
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
      "api_id": "01a24cb43a69741db0f0a8f12f69a746",
      "_id": "6b0300000000000000000002"
    },
    "apiName": "bunny.net"
  },
  {
    "source": {
      "_id": "6b0700000000000000000001",
      "api_id": "01a24cb43a697c0d88ba6ef1f0949597",
      "name": "create-response",
      "method": "post",
      "endpoint": "/responses",
      "data": "$payload.data",
      "description": "Creates a model response using OpenAI's Responses API. Pass the provider-native request body in data.",
      "enabled": true,
      "apiId": "01a24cb43a697c0d88ba6ef1f0949597",
      "uuid": "6b0700000000000000000001"
    },
    "apiName": "openai"
  },
  {
    "source": {
      "_id": "6b0700000000000000000003",
      "api_id": "01a24cb43a6975db88f9f08123955519",
      "name": "create-message",
      "method": "post",
      "endpoint": "/messages",
      "data": "$payload.data",
      "description": "Creates a message using Anthropic's Messages API. Pass the provider-native request body in data.",
      "enabled": true,
      "apiId": "01a24cb43a6975db88f9f08123955519",
      "uuid": "6b0700000000000000000003"
    },
    "apiName": "Claude"
  },
  {
    "source": {
      "_id": "6b0700000000000000000002",
      "api_id": "01a24cb43a6973649f10afe9b75887ce",
      "name": "create-chat-completion",
      "method": "post",
      "endpoint": "/chat/completions",
      "data": "$payload.data",
      "description": "Creates a Gemini response through Google's OpenAI-compatible Chat Completions API. Pass the provider-native request body in data.",
      "enabled": true,
      "apiId": "01a24cb43a6973649f10afe9b75887ce",
      "uuid": "6b0700000000000000000002"
    },
    "apiName": "gemini"
  }
];

export default {
  execute: 'db.object.update',
  array: 'endpoints',
  upsert: true,
  object: records.map(({ source, apiName }) => addHttpExecution(source, apiName))
};
