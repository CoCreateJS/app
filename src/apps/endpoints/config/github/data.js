/* Explicit endpoint execution definitions. */
export default {
  "execute": "db.object.update",
  "array": "endpoints",
  "upsert": true,
  "object": [
    {
      "apiId": "01a24cb43a697582afe2b3e274164081",
      "description": "Gets a managed private repository by organization repository name.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/repos/",
            "$apiConfig.owner",
            "/",
            "$data.data.name"
          ]
        ]
      },
      "method": "get",
      "name": "get-organization-repository",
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
      "$payload.github-organizations.get-organization-repository": "$responseData",
      "uuid": "01a2760bf43d75418b52b265bcb12965"
    },
    {
      "actions": {
        "templateOwner": {
          "$if.$payload.data.templateOwner.$type": {
            "string": {
              "$if.$payload.data.templateOwner.$regex": {
                "\\S": {
                  "$payload.data.templateOwner.trim": []
                },
                "$else": {
                  "$throw": "create-repository-from-template requires data.templateOwner."
                }
              }
            },
            "$else": {
              "$throw": "create-repository-from-template requires data.templateOwner."
            }
          }
        },
        "templateRepository": {
          "$if.$payload.data.templateRepository.$type": {
            "string": {
              "$if.$payload.data.templateRepository.$regex": {
                "\\S": {
                  "$payload.data.templateRepository.trim": []
                },
                "$else": {
                  "$throw": "create-repository-from-template requires data.templateRepository."
                }
              }
            },
            "$else": {
              "$throw": "create-repository-from-template requires data.templateRepository."
            }
          }
        },
        "repositoryName": {
          "$if.$payload.data.name.$type": {
            "string": {
              "$if.$payload.data.name.$regex": {
                "\\S": {
                  "$payload.data.name.trim": []
                },
                "$else": {
                  "$throw": "create-repository-from-template requires data.name."
                }
              }
            },
            "$else": {
              "$throw": "create-repository-from-template requires data.name."
            }
          }
        }
      },
      "apiId": "01a24cb43a697582afe2b3e274164081",
      "data": {
        "owner": "$apiConfig.owner",
        "name": "$repositoryName",
        "private": true,
        "include_all_branches": false
      },
      "description": "Creates a private repository in the managed organization from a GitHub template repository. Pass templateOwner, templateRepository, and name; name is the destination repository name.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/repos/",
            "$templateOwner",
            "/",
            "$templateRepository",
            "/generate"
          ]
        ]
      },
      "method": "post",
      "name": "create-repository-from-template",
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
          "$JSON.stringify": {
            "owner": "$apiConfig.owner",
            "name": "$repositoryName",
            "private": true,
            "include_all_branches": false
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
      "$payload.github-organizations.create-repository-from-template": "$responseData",
      "uuid": "01a2760bf43d7f0f8adffcd290aa1532"
    },
    {
      "actions": {
        "repositoryName": {
          "$if.$payload.data.name.$type": {
            "string": {
              "$if.$payload.data.name.$regex": {
                "\\S": {
                  "$payload.data.name.trim": []
                },
                "$else": {
                  "$throw": "A repository name is required."
                }
              }
            },
            "$else": {
              "$throw": "A repository name is required."
            }
          }
        },
        "branch": {
          "$if.$payload.data.branch.$type": {
            "string": {
              "$if.$payload.data.branch.$regex": {
                "\\S": {
                  "$payload.data.branch.trim": []
                },
                "$else": {
                  "$throw": "A branch is required."
                }
              }
            },
            "$else": {
              "$throw": "A branch is required."
            }
          }
        },
        "filePath": {
          "$if.$payload.data.path.$type": {
            "string": {
              "$if.$payload.data.path.$regex": {
                "\\S": {
                  "$payload.data.path.trim": []
                },
                "$else": {
                  "$throw": "A repository file path is required."
                }
              }
            },
            "$else": {
              "$throw": "A repository file path is required."
            }
          }
        }
      },
      "apiId": "01a24cb43a697582afe2b3e274164081",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/repos/",
            "$apiConfig.owner",
            "/",
            "$repositoryName",
            "/contents/",
            {
              "$encodeURIComponent": "$filePath"
            }
          ]
        ]
      },
      "method": "get",
      "name": "get-repository-file",
      "searchParams": {
        "ref": "$branch"
      },
      "requestBaseUrl": "$apiConfig.url",
      "requestParams": {
        "$URLSearchParams": [
          {
            "ref": "$branch"
          }
        ]
      },
      "requestPath": {
        "$concat": [
          [
            "$endpoint",
            "?",
            {
              "$requestParams.toString": []
            }
          ]
        ]
      },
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
      "$payload.github-organizations.get-repository-file": "$responseData",
      "uuid": "01a2760bf43d7aae9f7bfdfabdabb265"
    },
    {
      "actions": {
        "repositoryName": {
          "$if.$payload.data.name.$type": {
            "string": {
              "$if.$payload.data.name.$regex": {
                "\\S": {
                  "$payload.data.name.trim": []
                },
                "$else": {
                  "$throw": "A repository name is required."
                }
              }
            },
            "$else": {
              "$throw": "A repository name is required."
            }
          }
        },
        "branch": {
          "$if.$payload.data.branch.$type": {
            "string": {
              "$if.$payload.data.branch.$regex": {
                "\\S": {
                  "$payload.data.branch.trim": []
                },
                "$else": {
                  "$throw": "A branch is required."
                }
              }
            },
            "$else": {
              "$throw": "A branch is required."
            }
          }
        },
        "filePath": {
          "$if.$payload.data.path.$type": {
            "string": {
              "$if.$payload.data.path.$regex": {
                "\\S": {
                  "$payload.data.path.trim": []
                },
                "$else": {
                  "$throw": "A repository file path is required."
                }
              }
            },
            "$else": {
              "$throw": "A repository file path is required."
            }
          }
        },
        "fileSha": {
          "$if.$payload.data.sha.$type": {
            "string": {
              "$if.$payload.data.sha.$regex": {
                "\\S": {
                  "$payload.data.sha.trim": []
                },
                "$else": {
                  "$throw": "The existing file SHA is required."
                }
              }
            },
            "$else": {
              "$throw": "The existing file SHA is required."
            }
          }
        },
        "contentBytes": {
          "$Buffer.from": [
            "$payload.data.content",
            "utf8"
          ]
        },
        "contentBase64": {
          "$contentBytes.toString": "base64"
        }
      },
      "apiId": "01a24cb43a697582afe2b3e274164081",
      "data": {
        "message": "$payload.data.message",
        "branch": "$branch",
        "sha": "$fileSha",
        "content": "$contentBase64"
      },
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/repos/",
            "$apiConfig.owner",
            "/",
            "$repositoryName",
            "/contents/",
            {
              "$encodeURIComponent": "$filePath"
            }
          ]
        ]
      },
      "method": "put",
      "name": "update-repository-file",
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
          "$JSON.stringify": {
            "message": "$payload.data.message",
            "branch": "$branch",
            "sha": "$fileSha",
            "content": "$contentBase64"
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
      "$payload.github-organizations.update-repository-file": "$responseData",
      "uuid": "01a2760bf43d7f9c9f2ac1a859918f54"
    },
    {
      "actions": {
        "repositoryName": {
          "$if.$payload.data.name.$type": {
            "string": {
              "$if.$payload.data.name.$regex": {
                "\\S": {
                  "$payload.data.name.trim": []
                },
                "$else": {
                  "$throw": "A repository name is required."
                }
              }
            },
            "$else": {
              "$throw": "A repository name is required."
            }
          }
        },
        "branch": {
          "$if.$payload.data.branch.$type": {
            "string": {
              "$if.$payload.data.branch.$regex": {
                "\\S": {
                  "$payload.data.branch.trim": []
                },
                "$else": {
                  "$throw": "A branch is required."
                }
              }
            },
            "$else": {
              "$throw": "A branch is required."
            }
          }
        },
        "commitSha": {
          "$if.$payload.data.sha.$type": {
            "string": {
              "$if.$payload.data.sha.$regex": {
                "\\S": {
                  "$payload.data.sha.trim": []
                },
                "$else": {
                  "$throw": "A starting commit SHA is required."
                }
              }
            },
            "$else": {
              "$throw": "A starting commit SHA is required."
            }
          }
        }
      },
      "apiId": "01a24cb43a697582afe2b3e274164081",
      "data": {
        "ref": {
          "$concat": [
            [
              "refs/heads/",
              "$branch"
            ]
          ]
        },
        "sha": "$commitSha"
      },
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/repos/",
            "$apiConfig.owner",
            "/",
            "$repositoryName",
            "/git/refs"
          ]
        ]
      },
      "method": "post",
      "name": "create-repository-branch",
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
          "$JSON.stringify": {
            "ref": {
              "$concat": [
                [
                  "refs/heads/",
                  "$branch"
                ]
              ]
            },
            "sha": "$commitSha"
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
      "$payload.github-organizations.create-repository-branch": "$responseData",
      "uuid": "01a2760bf43d7b31be3063e4fcfbd833"
    },
    {
      "actions": {
        "repositoryName": {
          "$if.$payload.data.name.$type": {
            "string": {
              "$if.$payload.data.name.$regex": {
                "\\S": {
                  "$payload.data.name.trim": []
                },
                "$else": {
                  "$throw": "A repository name is required."
                }
              }
            },
            "$else": {
              "$throw": "A repository name is required."
            }
          }
        },
        "publicKey": {
          "$if.$payload.data.publicKey.$type": {
            "string": {
              "$if.$payload.data.publicKey.$regex": {
                "^ssh-rsa [A-Za-z0-9+/]+={0,2}$": {
                  "$payload.data.publicKey.trim": []
                },
                "$else": {
                  "$throw": "An SSH public key is required."
                }
              }
            },
            "$else": {
              "$throw": "An SSH public key is required."
            }
          }
        }
      },
      "apiId": "01a24cb43a697582afe2b3e274164081",
      "data": {
        "title": {
          "$concat": [
            [
              "CoCreate repository ",
              "$repositoryName"
            ]
          ]
        },
        "key": "$publicKey",
        "read_only": false
      },
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/repos/",
            "$apiConfig.owner",
            "/",
            "$repositoryName",
            "/keys"
          ]
        ]
      },
      "method": "post",
      "name": "create-repository-deploy-key",
      "url": "https://api.github.com",
      "requestBaseUrl": "$url",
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
          "$JSON.stringify": {
            "title": {
              "$concat": [
                [
                  "CoCreate repository ",
                  "$repositoryName"
                ]
              ]
            },
            "key": "$publicKey",
            "read_only": false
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
      "$payload.github-organizations.create-repository-deploy-key": "$responseData",
      "uuid": "01a2760bf43d77e9b99cf54caa1618a9"
    },
    {
      "apiId": "01a24cb43a697582afe2b3e274164081",
      "enabled": true,
      "endpoint": "/meta",
      "method": "get",
      "name": "get-github-ssh-host-keys",
      "url": "https://api.github.com",
      "requestBaseUrl": "$url",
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
      "$payload.github-organizations.get-github-ssh-host-keys": "$responseData",
      "uuid": "01a2760bf43d7b3eab7962ff87d937be"
    }
  ]
};
