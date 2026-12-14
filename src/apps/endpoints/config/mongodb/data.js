/* Explicit endpoint execution definitions. */
export default {
  "execute": "db.object.update",
  "array": "endpoints",
  "upsert": true,
  "object": [
    {
      "actions": {
        "tokenResponse": {
          "url": "https://cloud.mongodb.com",
          "endpoint": "/api/oauth/token",
          "method": "post",
          "headers": {
            "Authorization": {
              "$concat": [
                [
                  "Basic ",
                  {
                    "$kms.security.base64Encode": {
                      "$concat": [
                        [
                          "$apiConfig.clientId",
                          ":",
                          "$apiConfig.clientSecret"
                        ]
                      ]
                    }
                  }
                ]
              ]
            },
            "Accept": "application/json",
            "Content-Type": "application/x-www-form-urlencoded"
          },
          "encoding": "form",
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
                {
                  "$evaluateAsync": {
                    "$JSON.stringify": "$apiConfig.headers"
                  }
                },
                "$headers",
                {
                  "Content-Type": "application/x-www-form-urlencoded"
                }
              ]
            },
            "body": {
              "$URLSearchParams": [
                {
                  "grant_type": "client_credentials"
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
            "$JSON.parse": "$apiResponseText"
          }
        },
        "accessToken": "$tokenResponse.data.access_token",
        "authorizationHeader": {
          "$concat": [
            [
              "Bearer ",
              "$accessToken"
            ]
          ]
        },
        "organizationName": {
          "$if.$payload.data.organizationName.$type": {
            "string": {
              "$if.$payload.data.organizationName.$regex": {
                "\\S": {
                  "$payload.data.organizationName.trim": []
                },
                "$else": {
                  "$throw": "create-organization requires an organizationName."
                }
              }
            },
            "$else": {
              "$throw": "create-organization requires an organizationName."
            }
          }
        }
      },
      "apiId": "01a24cb43a697a4b9a66ee10b8b0be03",
      "data": {
        "name": "$payload.data.organizationName"
      },
      "description": "Creates an Atlas organization with the supplied organizationName. Atlas requires the calling organization to be a paying organization; configure service account credentials and confirm billing eligibility before enabling.",
      "enabled": false,
      "endpoint": "/orgs",
      "headers": {
        "Authorization": "Bearer {{$actions.tokenResponse.data.access_token}}",
        "Accept": "application/vnd.atlas.2025-03-12+json",
        "Content-Type": "application/json"
      },
      "method": "post",
      "name": "create-organization",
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
            },
            "$headers"
          ]
        },
        "body": {
          "$JSON.stringify": {
            "name": "$payload.data.organizationName"
          }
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
      "$payload.mongodb-atlas-admin.create-organization": "$responseData",
      "uuid": "01a2760bf4417130b34ffe67f43eea16"
    },
    {
      "actions": {
        "tokenResponse": {
          "url": "https://cloud.mongodb.com",
          "endpoint": "/api/oauth/token",
          "method": "post",
          "headers": {
            "Authorization": {
              "$concat": [
                [
                  "Basic ",
                  {
                    "$kms.security.base64Encode": {
                      "$concat": [
                        [
                          "$apiConfig.clientId",
                          ":",
                          "$apiConfig.clientSecret"
                        ]
                      ]
                    }
                  }
                ]
              ]
            },
            "Accept": "application/json",
            "Content-Type": "application/x-www-form-urlencoded"
          },
          "encoding": "form",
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
                {
                  "$evaluateAsync": {
                    "$JSON.stringify": "$apiConfig.headers"
                  }
                },
                "$headers",
                {
                  "Content-Type": "application/x-www-form-urlencoded"
                }
              ]
            },
            "body": {
              "$URLSearchParams": [
                {
                  "grant_type": "client_credentials"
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
            "$JSON.parse": "$apiResponseText"
          }
        },
        "accessToken": "$tokenResponse.data.access_token",
        "authorizationHeader": {
          "$concat": [
            [
              "Bearer ",
              "$accessToken"
            ]
          ]
        },
        "projectName": {
          "$if.$payload.data.projectName.$type": {
            "string": {
              "$if.$payload.data.projectName.$regex": {
                "\\S": {
                  "$payload.data.projectName.trim": []
                },
                "$else": {
                  "$throw": "create-project requires a projectName."
                }
              }
            },
            "$else": {
              "$throw": "create-project requires a projectName."
            }
          }
        },
        "atlasOrganizationId": {
          "$if.$payload.data.atlasOrganizationId.$type": {
            "string": {
              "$if.$payload.data.atlasOrganizationId.$regex": {
                "\\S": {
                  "$payload.data.atlasOrganizationId.trim": []
                },
                "$else": {
                  "$throw": "create-project requires the Atlas organization ID returned by create-organization."
                }
              }
            },
            "$else": {
              "$throw": "create-project requires the Atlas organization ID returned by create-organization."
            }
          }
        }
      },
      "apiId": "01a24cb43a697a4b9a66ee10b8b0be03",
      "data": {
        "name": "$payload.data.projectName",
        "orgId": "$payload.data.atlasOrganizationId"
      },
      "description": "Creates an Atlas project with the supplied projectName in the specified Atlas organization.",
      "enabled": false,
      "endpoint": "/groups",
      "headers": {
        "Authorization": "Bearer {{$actions.tokenResponse.data.access_token}}",
        "Accept": "application/vnd.atlas.2025-03-12+json",
        "Content-Type": "application/json"
      },
      "method": "post",
      "name": "create-project",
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
            },
            "$headers"
          ]
        },
        "body": {
          "$JSON.stringify": {
            "name": "$payload.data.projectName",
            "orgId": "$payload.data.atlasOrganizationId"
          }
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
      "$payload.mongodb-atlas-admin.create-project": "$responseData",
      "uuid": "01a2760bf4417f3ab91f1cb873e4b047"
    },
    {
      "actions": {
        "tokenResponse": {
          "url": "https://cloud.mongodb.com",
          "endpoint": "/api/oauth/token",
          "method": "post",
          "headers": {
            "Authorization": {
              "$concat": [
                [
                  "Basic ",
                  {
                    "$kms.security.base64Encode": {
                      "$concat": [
                        [
                          "$apiConfig.clientId",
                          ":",
                          "$apiConfig.clientSecret"
                        ]
                      ]
                    }
                  }
                ]
              ]
            },
            "Accept": "application/json",
            "Content-Type": "application/x-www-form-urlencoded"
          },
          "encoding": "form",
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
                {
                  "$evaluateAsync": {
                    "$JSON.stringify": "$apiConfig.headers"
                  }
                },
                "$headers",
                {
                  "Content-Type": "application/x-www-form-urlencoded"
                }
              ]
            },
            "body": {
              "$URLSearchParams": [
                {
                  "grant_type": "client_credentials"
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
            "$JSON.parse": "$apiResponseText"
          }
        },
        "accessToken": "$tokenResponse.data.access_token",
        "authorizationHeader": {
          "$concat": [
            [
              "Bearer ",
              "$accessToken"
            ]
          ]
        }
      },
      "apiId": "01a24cb43a697a4b9a66ee10b8b0be03",
      "data": "$payload.data.cluster",
      "description": "Creates an Atlas cluster in the specified project using the supplied cluster specification. Pass the Atlas cluster request body as data.cluster; tier, provider, region, and topology are selected by the caller.",
      "enabled": false,
      "endpoint": {
        "$concat": [
          [
            "/groups/",
            "$payload.data.atlasProjectId",
            "/clusters"
          ]
        ]
      },
      "headers": {
        "Authorization": "Bearer {{$actions.tokenResponse.data.access_token}}",
        "Accept": "application/vnd.atlas.2025-03-12+json",
        "Content-Type": "application/json"
      },
      "method": "post",
      "name": "create-cluster",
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
            },
            "$headers"
          ]
        },
        "body": {
          "$JSON.stringify": "$payload.data.cluster"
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
      "$payload.mongodb-atlas-admin.create-cluster": "$responseData",
      "uuid": "01a2760bf441752789e34855605537fc"
    },
    {
      "actions": {
        "tokenResponse": {
          "url": "https://cloud.mongodb.com",
          "endpoint": "/api/oauth/token",
          "method": "post",
          "headers": {
            "Authorization": {
              "$concat": [
                [
                  "Basic ",
                  {
                    "$kms.security.base64Encode": {
                      "$concat": [
                        [
                          "$apiConfig.clientId",
                          ":",
                          "$apiConfig.clientSecret"
                        ]
                      ]
                    }
                  }
                ]
              ]
            },
            "Accept": "application/json",
            "Content-Type": "application/x-www-form-urlencoded"
          },
          "encoding": "form",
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
                {
                  "$evaluateAsync": {
                    "$JSON.stringify": "$apiConfig.headers"
                  }
                },
                "$headers",
                {
                  "Content-Type": "application/x-www-form-urlencoded"
                }
              ]
            },
            "body": {
              "$URLSearchParams": [
                {
                  "grant_type": "client_credentials"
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
            "$JSON.parse": "$apiResponseText"
          }
        },
        "accessToken": "$tokenResponse.data.access_token",
        "authorizationHeader": {
          "$concat": [
            [
              "Bearer ",
              "$accessToken"
            ]
          ]
        }
      },
      "apiId": "01a24cb43a697a4b9a66ee10b8b0be03",
      "data": [
        {
          "cidrBlock": "$payload.data.cidrBlock",
          "comment": "$payload.data.comment"
        }
      ],
      "description": "Adds one IPv4/IPv6 address or CIDR range to the Atlas project database access list. Use 0.0.0.0/0 for an all-IPv4-sources rule only when explicitly desired; the Atlas database user is still required.",
      "enabled": false,
      "endpoint": {
        "$concat": [
          [
            "/groups/",
            "$payload.data.atlasProjectId",
            "/accessList"
          ]
        ]
      },
      "headers": {
        "Authorization": "Bearer {{$actions.tokenResponse.data.access_token}}",
        "Accept": "application/vnd.atlas.2025-03-12+json",
        "Content-Type": "application/json"
      },
      "method": "post",
      "name": "add-project-ip-access-list-entry",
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
            },
            "$headers"
          ]
        },
        "body": {
          "$JSON.stringify": [
            {
              "cidrBlock": "$payload.data.cidrBlock",
              "comment": "$payload.data.comment"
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
      "$payload.mongodb-atlas-admin.add-project-ip-access-list-entry": "$responseData",
      "uuid": "01a2760bf44177e5a887175abb433478"
    },
    {
      "actions": {
        "tokenResponse": {
          "url": "https://cloud.mongodb.com",
          "endpoint": "/api/oauth/token",
          "method": "post",
          "headers": {
            "Authorization": {
              "$concat": [
                [
                  "Basic ",
                  {
                    "$kms.security.base64Encode": {
                      "$concat": [
                        [
                          "$apiConfig.clientId",
                          ":",
                          "$apiConfig.clientSecret"
                        ]
                      ]
                    }
                  }
                ]
              ]
            },
            "Accept": "application/json",
            "Content-Type": "application/x-www-form-urlencoded"
          },
          "encoding": "form",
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
                {
                  "$evaluateAsync": {
                    "$JSON.stringify": "$apiConfig.headers"
                  }
                },
                "$headers",
                {
                  "Content-Type": "application/x-www-form-urlencoded"
                }
              ]
            },
            "body": {
              "$URLSearchParams": [
                {
                  "grant_type": "client_credentials"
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
            "$JSON.parse": "$apiResponseText"
          }
        },
        "accessToken": "$tokenResponse.data.access_token",
        "authorizationHeader": {
          "$concat": [
            [
              "Bearer ",
              "$accessToken"
            ]
          ]
        }
      },
      "apiId": "01a24cb43a697a4b9a66ee10b8b0be03",
      "description": "Removes an Atlas project IP access-list entry. For a CIDR entry, pass the slash URL-encoded as %2F.",
      "enabled": false,
      "endpoint": {
        "$concat": [
          [
            "/groups/",
            "$payload.data.atlasProjectId",
            "/accessList/",
            "$payload.data.entryValue"
          ]
        ]
      },
      "headers": {
        "Authorization": "Bearer {{$actions.tokenResponse.data.access_token}}",
        "Accept": "application/vnd.atlas.2025-03-12+json",
        "Content-Type": "application/json"
      },
      "method": "delete",
      "name": "remove-project-ip-access-list-entry",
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
            },
            "$headers"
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
      "$payload.mongodb-atlas-admin.remove-project-ip-access-list-entry": "$responseData",
      "uuid": "01a2760bf441792d8cdfeb531e118968"
    },
    {
      "actions": {
        "tokenResponse": {
          "url": "https://cloud.mongodb.com",
          "endpoint": "/api/oauth/token",
          "method": "post",
          "headers": {
            "Authorization": {
              "$concat": [
                [
                  "Basic ",
                  {
                    "$kms.security.base64Encode": {
                      "$concat": [
                        [
                          "$apiConfig.clientId",
                          ":",
                          "$apiConfig.clientSecret"
                        ]
                      ]
                    }
                  }
                ]
              ]
            },
            "Accept": "application/json",
            "Content-Type": "application/x-www-form-urlencoded"
          },
          "encoding": "form",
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
                {
                  "$evaluateAsync": {
                    "$JSON.stringify": "$apiConfig.headers"
                  }
                },
                "$headers",
                {
                  "Content-Type": "application/x-www-form-urlencoded"
                }
              ]
            },
            "body": {
              "$URLSearchParams": [
                {
                  "grant_type": "client_credentials"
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
            "$JSON.parse": "$apiResponseText"
          }
        },
        "accessToken": "$tokenResponse.data.access_token",
        "authorizationHeader": {
          "$concat": [
            [
              "Bearer ",
              "$accessToken"
            ]
          ]
        }
      },
      "apiId": "01a24cb43a697a4b9a66ee10b8b0be03",
      "data": {
        "databaseName": "admin",
        "username": "$payload.data.username",
        "password": "$payload.data.password",
        "roles": [
          {
            "databaseName": "admin",
            "roleName": "readWriteAnyDatabase"
          }
        ],
        "scopes": [
          {
            "name": "$payload.data.clusterName",
            "type": "CLUSTER"
          }
        ]
      },
      "description": "Creates a SCRAM database user scoped to one Atlas cluster with readWriteAnyDatabase access. Store the password securely; it is not returned by Atlas.",
      "enabled": false,
      "endpoint": {
        "$concat": [
          [
            "/groups/",
            "$payload.data.atlasProjectId",
            "/databaseUsers"
          ]
        ]
      },
      "headers": {
        "Authorization": "Bearer {{$actions.tokenResponse.data.access_token}}",
        "Accept": "application/vnd.atlas.2025-03-12+json",
        "Content-Type": "application/json"
      },
      "method": "post",
      "name": "create-database-user",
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
            },
            "$headers"
          ]
        },
        "body": {
          "$JSON.stringify": {
            "databaseName": "admin",
            "username": "$payload.data.username",
            "password": "$payload.data.password",
            "roles": [
              {
                "databaseName": "admin",
                "roleName": "readWriteAnyDatabase"
              }
            ],
            "scopes": [
              {
                "name": "$payload.data.clusterName",
                "type": "CLUSTER"
              }
            ]
          }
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
      "$payload.mongodb-atlas-admin.create-database-user": "$responseData",
      "uuid": "01a2760bf4417c2699bd7b8c92e5dc77"
    },
    {
      "actions": {
        "tokenResponse": {
          "url": "https://cloud.mongodb.com",
          "endpoint": "/api/oauth/token",
          "method": "post",
          "headers": {
            "Authorization": {
              "$concat": [
                [
                  "Basic ",
                  {
                    "$kms.security.base64Encode": {
                      "$concat": [
                        [
                          "$apiConfig.clientId",
                          ":",
                          "$apiConfig.clientSecret"
                        ]
                      ]
                    }
                  }
                ]
              ]
            },
            "Accept": "application/json",
            "Content-Type": "application/x-www-form-urlencoded"
          },
          "encoding": "form",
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
                {
                  "$evaluateAsync": {
                    "$JSON.stringify": "$apiConfig.headers"
                  }
                },
                "$headers",
                {
                  "Content-Type": "application/x-www-form-urlencoded"
                }
              ]
            },
            "body": {
              "$URLSearchParams": [
                {
                  "grant_type": "client_credentials"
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
            "$JSON.parse": "$apiResponseText"
          }
        },
        "accessToken": "$tokenResponse.data.access_token",
        "authorizationHeader": {
          "$concat": [
            [
              "Bearer ",
              "$accessToken"
            ]
          ]
        }
      },
      "apiId": "01a24cb43a697a4b9a66ee10b8b0be03",
      "description": "Returns Atlas cluster details, including connectionStrings.standardSrv. Combine that URI with the separately stored database username/password and encode credentials before use.",
      "enabled": false,
      "endpoint": {
        "$concat": [
          [
            "/groups/",
            "$payload.data.atlasProjectId",
            "/clusters/",
            "$payload.data.clusterName"
          ]
        ]
      },
      "headers": {
        "Authorization": "Bearer {{$actions.tokenResponse.data.access_token}}",
        "Accept": "application/vnd.atlas.2025-03-12+json",
        "Content-Type": "application/json"
      },
      "method": "get",
      "name": "get-cluster-connection",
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
            },
            "$headers"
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
      "$payload.mongodb-atlas-admin.get-cluster-connection": "$responseData",
      "uuid": "01a2760bf441701b9e1612440e52914a"
    },
    {
      "actions": {
        "tokenResponse": {
          "url": "https://cloud.mongodb.com",
          "endpoint": "/api/oauth/token",
          "method": "post",
          "headers": {
            "Authorization": {
              "$concat": [
                [
                  "Basic ",
                  {
                    "$kms.security.base64Encode": {
                      "$concat": [
                        [
                          "$apiConfig.clientId",
                          ":",
                          "$apiConfig.clientSecret"
                        ]
                      ]
                    }
                  }
                ]
              ]
            },
            "Accept": "application/json",
            "Content-Type": "application/x-www-form-urlencoded"
          },
          "encoding": "form",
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
                {
                  "$evaluateAsync": {
                    "$JSON.stringify": "$apiConfig.headers"
                  }
                },
                "$headers",
                {
                  "Content-Type": "application/x-www-form-urlencoded"
                }
              ]
            },
            "body": {
              "$URLSearchParams": [
                {
                  "grant_type": "client_credentials"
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
            "$JSON.parse": "$apiResponseText"
          }
        },
        "accessToken": "$tokenResponse.data.access_token",
        "authorizationHeader": {
          "$concat": [
            [
              "Bearer ",
              "$accessToken"
            ]
          ]
        },
        "atlasOrganizationId": {
          "$if.$payload.data.atlasOrganizationId.$type": {
            "string": {
              "$if.$payload.data.atlasOrganizationId.$regex": {
                "\\S": {
                  "$payload.data.atlasOrganizationId.trim": []
                },
                "$else": {
                  "$throw": "invite-organization-user requires an Atlas organization ID."
                }
              }
            },
            "$else": {
              "$throw": "invite-organization-user requires an Atlas organization ID."
            }
          }
        },
        "inviteEmail": {
          "$if.$payload.data.email.$type": {
            "string": {
              "$if.$payload.data.email.$regex": {
                "\\S": {
                  "$payload.data.email.trim": []
                },
                "$else": {
                  "$throw": "invite-organization-user requires an email address."
                }
              }
            },
            "$else": {
              "$throw": "invite-organization-user requires an email address."
            }
          }
        },
        "organizationRole": {
          "$if.$payload.data.organizationRole.$type": {
            "string": {
              "$if.$payload.data.organizationRole.$regex": {
                "\\S": {
                  "$payload.data.organizationRole.trim": []
                },
                "$else": {
                  "$throw": "invite-organization-user requires an organizationRole."
                }
              }
            },
            "$else": {
              "$throw": "invite-organization-user requires an organizationRole."
            }
          }
        }
      },
      "apiId": "01a24cb43a697a4b9a66ee10b8b0be03",
      "data": {
        "username": "$payload.data.email",
        "roles": {
          "orgRoles": [
            "$organizationRole"
          ]
        }
      },
      "description": "Invites the supplied email to the specified Atlas organization with the supplied organizationRole. The response includes the Atlas user ID and membership status; the user must accept the invitation.",
      "enabled": false,
      "endpoint": {
        "$concat": [
          [
            "/orgs/",
            "$payload.data.atlasOrganizationId",
            "/users"
          ]
        ]
      },
      "headers": {
        "Authorization": "Bearer {{$actions.tokenResponse.data.access_token}}",
        "Accept": "application/vnd.atlas.2025-03-12+json",
        "Content-Type": "application/json"
      },
      "method": "post",
      "name": "invite-organization-user",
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
            },
            "$headers"
          ]
        },
        "body": {
          "$JSON.stringify": {
            "username": "$payload.data.email",
            "roles": {
              "orgRoles": [
                "$organizationRole"
              ]
            }
          }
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
      "$payload.mongodb-atlas-admin.invite-organization-user": "$responseData",
      "uuid": "01a2760bf4417d628c39cd9909bf92cd"
    }
  ]
};
