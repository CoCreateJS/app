import { addHttpExecution } from '../httpExecution.js';

const records = [
  {
    "source": {
      "apiId": "01a24cb43a697582afe2b3e274164081",
      "description": "Gets a managed private repository by organization repository name.",
      "enabled": true,
      "endpoint": {
        "$concat": [
          [
            "/repos/",
            "$owner",
            "/",
            "$data.data.name"
          ]
        ]
      },
      "method": "get",
      "name": "get-organization-repository",
      "api_id": "01a24cb43a697582afe2b3e274164081",
      "_id": "65f8cb447b39a3c1a8904e3c"
    },
    "apiName": "github-organizations"
  },
  {
    "source": {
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
        "owner": "$owner",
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
      "api_id": "01a24cb43a697582afe2b3e274164081",
      "_id": "6b0000000000000000000012"
    },
    "apiName": "github-organizations"
  },
  {
    "source": {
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
            "$owner",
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
      "api_id": "01a24cb43a697582afe2b3e274164081",
      "_id": "6b0400000000000000000011"
    },
    "apiName": "github-organizations"
  },
  {
    "source": {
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
            "$owner",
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
      "api_id": "01a24cb43a697582afe2b3e274164081",
      "_id": "6b0400000000000000000012"
    },
    "apiName": "github-organizations"
  },
  {
    "source": {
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
            "$owner",
            "/",
            "$repositoryName",
            "/git/refs"
          ]
        ]
      },
      "method": "post",
      "name": "create-repository-branch",
      "api_id": "01a24cb43a697582afe2b3e274164081",
      "_id": "6b0400000000000000000013"
    },
    "apiName": "github-organizations"
  },
  {
    "source": {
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
            "$owner",
            "/",
            "$repositoryName",
            "/keys"
          ]
        ]
      },
      "method": "post",
      "name": "create-repository-deploy-key",
      "url": "https://api.github.com",
      "api_id": "01a24cb43a697582afe2b3e274164081",
      "_id": "6b0500000000000000000011"
    },
    "apiName": "github-organizations"
  },
  {
    "source": {
      "apiId": "01a24cb43a697582afe2b3e274164081",
      "enabled": true,
      "endpoint": "/meta",
      "method": "get",
      "name": "get-github-ssh-host-keys",
      "url": "https://api.github.com",
      "api_id": "01a24cb43a697582afe2b3e274164081",
      "_id": "6b0500000000000000000012"
    },
    "apiName": "github-organizations"
  }
];

export default {
  execute: 'db.object.update',
  array: 'endpoints',
  upsert: true,
  object: records.map(({ source, apiName }) => addHttpExecution(source, apiName))
};
