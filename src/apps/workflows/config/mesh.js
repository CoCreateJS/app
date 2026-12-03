/** Mesh recovery exhaustion policy, editable as a workflow record. */
export default {
    "execute": "db.object.update",
    "array": "workflows",
    "upsert": true,
    "object": [
        {
            "_id": "6b0000000000000000000005",
            "name": "peerUnavailable",
            "enabled": true,
            "description": "Preserve missed Mesh messages and observer evidence, then mark an unreachable running peer failed. Never terminate or delete the server.",
            "actions": {
                "logs": {
                    "$crud.send": {
                        "execute": "db.object.update",
                        "array": "servers",
                        "object": {
                            "_id": "$data.0.serverId",
                            "$addToSet": {
                                "queuedMessages": {
                                    "$each": "$data.0.queuedMessages"
                                },
                                "peerFailures": {
                                    "id": "$data.0.id",
                                    "observerId": "$data.0.observerId",
                                    "observedAt": "$data.0.observedAt",
                                    "reason": "$data.0.reason",
                                    "peerOrganizationId": "$data.0.peerOrganizationId",
                                    "remoteAddress": "$data.0.remoteAddress",
                                    "retries": "$data.0.retries",
                                    "recoveryWaitMs": "$data.0.recoveryWaitMs",
                                    "closeCode": "$data.0.closeCode",
                                    "peerReachable": "$data.0.peerReachable"
                                }
                            }
                        },
                        "upsert": false
                    }
                },
                "logsSuccess": {
                    "$if.$logs.success.$eq": {
                        "$false": {
                            "$throw": "Unable to persist peer failure."
                        }
                    }
                },
                "logsErrors": {
                    "$if.$logs.error.$exists": {
                        "$true": {
                            "$if.$logs.error.length.$gt": {
                                "0": {
                                    "$throw": "Unable to persist peer failure."
                                }
                            }
                        }
                    }
                },
                "checkRecord": {
                    "$if.$logs.object.0.$exists": {
                        "$true": {},
                        "$else": {
                            "$throw": "Peer server record was not found."
                        }
                    }
                },
                "markFailed": {
                    "$if.$data.0.peerReachable.$eq": {
                        "$false": {
                            "status": {
                                "$crud.send": {
                                    "execute": "db.object.update",
                                    "array": "servers",
                                    "filter": {
                                        "query": {
                                            "_id": "$data.0.serverId",
                                            "$or": [
                                                {
                                                    "primary.status": "running"
                                                },
                                                {
                                                    "primary.status": "failed",
                                                    "primary.failure.source": "mesh"
                                                }
                                            ]
                                        }
                                    },
                                    "object": {
                                        "$set": {
                                            "primary.status": "failed",
                                            "primary.failure": {
                                                "source": "mesh",
                                                "reason": "$data.0.reason",
                                                "observerId": "$data.0.observerId",
                                                "observedAt": "$data.0.observedAt"
                                            }
                                        }
                                    },
                                    "upsert": false
                                }
                            },
                            "statusSuccess": {
                                "$if.$status.success.$eq": {
                                    "$false": {
                                        "$throw": "Unable to persist peer failure."
                                    }
                                }
                            },
                            "statusErrors": {
                                "$if.$status.error.$exists": {
                                    "$true": {
                                        "$if.$status.error.length.$gt": {
                                            "0": {
                                                "$throw": "Unable to persist peer failure."
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    ]
};
