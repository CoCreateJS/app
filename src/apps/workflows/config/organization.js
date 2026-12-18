export default {
    "execute": "db.object.update",
    "array": "workflows",
    "upsert": true,
    "object": [
        {
            "uuid": "01a289d973d873b38c0d1758d16b32da",
            "name": "createOrganization",
            "description": "Creates an organization and its managed platform key.",
            "enabled": true,
            "actions": {
                "organization": {
                    "result": {
                        "$db.execute": {
                            "execute": "db.object.create",
                            "array": "organizations",
                            "object": {
                                "name": "$data.organization.name",
                                "host": "$data.organization.host",
                                "location": "$data.organization.location",
                                "owner": "$payload.userId"
                            }
                        }
                    },
                    "checkError": {
                        "$if.$result.error.$exists": {
                            "$true": {
                                "$if.$result.error.length.$gt": {
                                    "0": {
                                        "$throw": "Unable to create organizations."
                                    }
                                }
                            }
                        }
                    },
                    "checkSuccess": {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to create organizations."
                            }
                        }
                    },
                    "checkRecord": {
                        "$if.$result.object.0.$exists": {
                            "$true": {},
                            "$else": {
                                "$throw": "Missing organizations record."
                            }
                        }
                    },
                    "value": "$result.object.0"
                },
                "managedKey": {
                    "result": {
                        "$db.execute": {
                            "execute": "db.object.create",
                            "array": "keys",
                            "object": {
                                "uuid": "$objectId",
                                "name": "Managed organization $actions.organization.value.uuid",
                                "type": "apiKey",
                                "status": "active",
                                "apiKey": {
                                    "$uuid": []
                                },
                                "admin": false,
                                "default": false,
                                "roles": [
                                    "6b0700000000000000000021"
                                ],
                                "managedOrganization": "$actions.organization.value.uuid"
                            }
                        }
                    },
                    "checkError": {
                        "$if.$result.error.$exists": {
                            "$true": {
                                "$if.$result.error.length.$gt": {
                                    "0": {
                                        "$throw": "Unable to create keys."
                                    }
                                }
                            }
                        }
                    },
                    "checkSuccess": {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to create keys."
                            }
                        }
                    },
                    "checkRecord": {
                        "$if.$result.object.0.$exists": {
                            "$true": {},
                            "$else": {
                                "$throw": "Missing keys record."
                            }
                        }
                    },
                    "value": "$result.object.0"
                },
                "$data.createOrganization": {
                    "$Object.assign": [
                        {},
                        "$actions.organization.value",
                        {
                            "managedKey": "$actions.managedKey.value.key"
                        }
                    ]
                }
            }
        },
        {
            "uuid": "01a289d973d876ce94e8ee88d9694755",
            "name": "seedOrganization",
            "description": "Seeds an organization database with its organization, owner, roles, and keys.",
            "enabled": true,
            "actions": {
                "organizationId": {
                    "$if.$data.organizationId.$exists": {
                        "$true": "$data.organizationId",
                        "$else": {
                            "$throw": "seedOrganization requires an organizationId."
                        }
                    }
                },
                "userId": {
                    "$if.$payload.userId.$exists": {
                        "$true": "$payload.userId",
                        "$else": {
                            "$throw": "seedOrganization requires an authenticated user."
                        }
                    }
                },
                "sourceOrganization": {
                    "result": {
                        "$db.execute": {
                            "execute": "db.object.read",
                            "array": "organizations",
                            "filter": {
                                "query": {
                                    "uuid": "$actions.organizationId",
                                    "owner": "$actions.userId"
                                },
                                "limit": 1
                            }
                        }
                    },
                    "checkError": {
                        "$if.$result.error.$exists": {
                            "$true": {
                                "$if.$result.error.length.$gt": {
                                    "0": {
                                        "$throw": "Unable to read organizations."
                                    }
                                }
                            }
                        }
                    },
                    "checkSuccess": {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to read organizations."
                            }
                        }
                    },
                    "checkRecord": {
                        "$if.$result.object.0.$exists": {
                            "$true": {},
                            "$else": {
                                "$throw": "Missing organizations record."
                            }
                        }
                    },
                    "value": "$result.object.0"
                },
                "organization": {
                    "result": {
                        "$db.execute": {
                            "execute": "db.object.create",
                            "array": "organizations",
                            "object": {
                                "$Object.assign": [
                                    {},
                                    "$actions.sourceOrganization.value",
                                    {
                                        "organizationId": "$actions.organizationId"
                                    }
                                ]
                            },
                            "organizationId": "$actions.organizationId",
                            "host": "$data.host"
                        }
                    },
                    "checkError": {
                        "$if.$result.error.$exists": {
                            "$true": {
                                "$if.$result.error.length.$gt": {
                                    "0": {
                                        "$throw": "Unable to create organizations."
                                    }
                                }
                            }
                        }
                    },
                    "checkSuccess": {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to create organizations."
                            }
                        }
                    },
                    "checkRecord": {
                        "$if.$result.object.0.$exists": {
                            "$true": {},
                            "$else": {
                                "$throw": "Missing organizations record."
                            }
                        }
                    },
                    "value": "$result.object.0"
                },
                "adminRole": {
                    "result": {
                        "$db.execute": {
                            "execute": "db.object.create",
                            "array": "keys",
                            "object": {
                                "uuid": "$objectId",
                                "description": "Administrator role granting full organization access.",
                                "admin": true,
                                "name": "admin",
                                "type": "role",
                                "status": "active"
                            },
                            "organizationId": "$actions.organizationId",
                            "host": "$data.host"
                        }
                    },
                    "checkError": {
                        "$if.$result.error.$exists": {
                            "$true": {
                                "$if.$result.error.length.$gt": {
                                    "0": {
                                        "$throw": "Unable to create keys."
                                    }
                                }
                            }
                        }
                    },
                    "checkSuccess": {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to create keys."
                            }
                        }
                    },
                    "checkRecord": {
                        "$if.$result.object.0.$exists": {
                            "$true": {},
                            "$else": {
                                "$throw": "Missing keys record."
                            }
                        }
                    },
                    "value": "$result.object.0"
                },
                "sourceKey": {
                    "result": {
                        "$db.execute": {
                            "execute": "db.object.read",
                            "array": "keys",
                            "filter": {
                                "query": {
                                    "type": "user",
                                    "key": "$actions.userId"
                                },
                                "limit": 1
                            }
                        }
                    },
                    "checkError": {
                        "$if.$result.error.$exists": {
                            "$true": {
                                "$if.$result.error.length.$gt": {
                                    "0": {
                                        "$throw": "Unable to read keys."
                                    }
                                }
                            }
                        }
                    },
                    "checkSuccess": {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to read keys."
                            }
                        }
                    },
                    "checkRecord": {
                        "$if.$result.object.0.$exists": {
                            "$true": {},
                            "$else": {
                                "$throw": "Missing keys record."
                            }
                        }
                    },
                    "value": "$result.object.0"
                },
                "sourceUser": {
                    "result": {
                        "$db.execute": {
                            "execute": "db.object.read",
                            "array": "$actions.sourceKey.value.array",
                            "filter": {
                                "query": {
                                    "uuid": "$actions.userId"
                                },
                                "limit": 1,
                                "key": {
                                    "password": 0
                                }
                            }
                        }
                    },
                    "checkError": {
                        "$if.$result.error.$exists": {
                            "$true": {
                                "$if.$result.error.length.$gt": {
                                    "0": {
                                        "$throw": "Unable to read $actions.sourceKey.value.array."
                                    }
                                }
                            }
                        }
                    },
                    "checkSuccess": {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to read $actions.sourceKey.value.array."
                            }
                        }
                    },
                    "checkRecord": {
                        "$if.$result.object.0.$exists": {
                            "$true": {},
                            "$else": {
                                "$throw": "Missing $actions.sourceKey.value.array record."
                            }
                        }
                    },
                    "value": "$result.object.0"
                },
                "user": {
                    "result": {
                        "$db.execute": {
                            "execute": "db.object.create",
                            "array": "$actions.sourceKey.value.array",
                            "object": {
                                "$Object.assign": [
                                    {},
                                    "$actions.sourceUser.value",
                                    {
                                        "organizationId": "$actions.organizationId"
                                    }
                                ]
                            },
                            "organizationId": "$actions.organizationId",
                            "host": "$data.host"
                        }
                    },
                    "checkError": {
                        "$if.$result.error.$exists": {
                            "$true": {
                                "$if.$result.error.length.$gt": {
                                    "0": {
                                        "$throw": "Unable to create $actions.sourceKey.value.array."
                                    }
                                }
                            }
                        }
                    },
                    "checkSuccess": {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to create $actions.sourceKey.value.array."
                            }
                        }
                    },
                    "checkRecord": {
                        "$if.$result.object.0.$exists": {
                            "$true": {},
                            "$else": {
                                "$throw": "Missing $actions.sourceKey.value.array record."
                            }
                        }
                    },
                    "value": "$result.object.0"
                },
                "userKey": {
                    "result": {
                        "$db.execute": {
                            "execute": "db.object.create",
                            "array": "keys",
                            "object": {
                                "uuid": "$objectId",
                                "type": "user",
                                "key": "$actions.userId",
                                "name": "$actions.sourceUser.value.name",
                                "array": "$actions.sourceKey.value.array",
                                "email": "$actions.sourceKey.value.email",
                                "username": "$actions.sourceKey.value.username",
                                "password": "$actions.sourceKey.value.password",
                                "roles": [
                                    "$actions.adminRole.value.uuid"
                                ],
                                "status": "active"
                            },
                            "organizationId": "$actions.organizationId",
                            "host": "$data.host"
                        }
                    },
                    "checkError": {
                        "$if.$result.error.$exists": {
                            "$true": {
                                "$if.$result.error.length.$gt": {
                                    "0": {
                                        "$throw": "Unable to create keys."
                                    }
                                }
                            }
                        }
                    },
                    "checkSuccess": {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to create keys."
                            }
                        }
                    },
                    "checkRecord": {
                        "$if.$result.object.0.$exists": {
                            "$true": {},
                            "$else": {
                                "$throw": "Missing keys record."
                            }
                        }
                    },
                    "value": "$result.object.0"
                },
                "adminKey": {
                    "result": {
                        "$db.execute": {
                            "execute": "db.object.create",
                            "array": "keys",
                            "object": {
                                "uuid": "$objectId",
                                "description": "Administrative API key with full organization access.",
                                "admin": true,
                                "name": "admin",
                                "apiKey": {
                                    "$uuid": []
                                },
                                "type": "apiKey",
                                "status": "active"
                            },
                            "organizationId": "$actions.organizationId",
                            "host": "$data.host"
                        }
                    },
                    "checkError": {
                        "$if.$result.error.$exists": {
                            "$true": {
                                "$if.$result.error.length.$gt": {
                                    "0": {
                                        "$throw": "Unable to create keys."
                                    }
                                }
                            }
                        }
                    },
                    "checkSuccess": {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to create keys."
                            }
                        }
                    },
                    "checkRecord": {
                        "$if.$result.object.0.$exists": {
                            "$true": {},
                            "$else": {
                                "$throw": "Missing keys record."
                            }
                        }
                    },
                    "value": "$result.object.0"
                },
                "sourceDefaultKey": {
                    "result": {
                        "$db.execute": {
                            "execute": "db.object.read",
                            "array": "keys",
                            "filter": {
                                "query": {
                                    "type": "apiKey",
                                    "default": true
                                },
                                "limit": 1
                            }
                        }
                    },
                    "checkError": {
                        "$if.$result.error.$exists": {
                            "$true": {
                                "$if.$result.error.length.$gt": {
                                    "0": {
                                        "$throw": "Unable to read keys."
                                    }
                                }
                            }
                        }
                    },
                    "checkSuccess": {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to read keys."
                            }
                        }
                    },
                    "checkRecord": {
                        "$if.$result.object.0.$exists": {
                            "$true": {},
                            "$else": {
                                "$throw": "Missing keys record."
                            }
                        }
                    },
                    "value": "$result.object.0"
                },
                "defaultKey": {
                    "result": {
                        "$db.execute": {
                            "execute": "db.object.create",
                            "array": "keys",
                            "object": {
                                "uuid": "$objectId",
                                "description": "Default API key for authentication, account access, and permitted content reads.",
                                "methods": "$actions.sourceDefaultKey.value.methods",
                                "default": true,
                                "name": "default",
                                "apiKey": {
                                    "$uuid": []
                                },
                                "type": "apiKey",
                                "status": "active"
                            },
                            "organizationId": "$actions.organizationId",
                            "host": "$data.host"
                        }
                    },
                    "checkError": {
                        "$if.$result.error.$exists": {
                            "$true": {
                                "$if.$result.error.length.$gt": {
                                    "0": {
                                        "$throw": "Unable to create keys."
                                    }
                                }
                            }
                        }
                    },
                    "checkSuccess": {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to create keys."
                            }
                        }
                    },
                    "checkRecord": {
                        "$if.$result.object.0.$exists": {
                            "$true": {},
                            "$else": {
                                "$throw": "Missing keys record."
                            }
                        }
                    },
                    "value": "$result.object.0"
                },
                "$data.seedOrganization": {
                    "initialized": true,
                    "organizationId": "$actions.organizationId",
                    "userId": "$actions.userId"
                }
            }
        }
    ]
};
