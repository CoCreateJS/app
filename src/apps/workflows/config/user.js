/** User invitation workflow, extracted from the Users server invite handler. */
export default {
    execute: "db.object.update",
    array: "workflows",
    upsert: true,
    object: [
        {
            _id: "6b0000000000000000000006",
            name: "inviteUser",
            description: "Adds an invitation to a user and sends it through the configured email API.",
            enabled: true,
            actions: {
                checkUser: {
                    "$if.$payload.userId.$exists": {
                        "$true": {},
                        "$else": {
                            "$throw": "Sign in before inviting a user."
                        }
                    }
                },
                email: {
                    "$if.$data.email.$regex": {
                        "\\S": "$data.email",
                        "$else": {
                            "$throw": "An email address is required."
                        }
                    }
                },
                name: {
                    "$if.$data.name.$regex": {
                        "\\S": "$data.name",
                        "$else": {
                            "$throw": "An organization or team name is required."
                        }
                    }
                },
                inviteId: {
                    "$uuid": []
                },
                key: {
                    result: {
                        "$db.execute": {
                            execute: "db.object.read",
                            array: "keys",
                            filter: {
                                query: {
                                    key: "$payload.userId"
                                },
                                limit: 1
                            }
                        }
                    },
                    checkSuccess: {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to resolve the inviter's user record."
                            }
                        }
                    },
                    value: "$result.object.0"
                },
                targetArray: {
                    "$null": [
                        "$actions.key.value.array",
                        "users"
                    ]
                },
                updateInviter: {
                    result: {
                        "$db.execute": {
                            execute: "db.object.update",
                            array: "$actions.targetArray",
                            object: {
                                uuid: "$payload.userId",
                                "$push.invitations": "$actions.inviteId",
                                "$addToSet.members": "$actions.email"
                            }
                        }
                    },
                    checkSuccess: {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to save the invitation."
                            }
                        }
                    },
                    checkRecord: {
                        "$if.$result.object.0.$exists": {
                            "$true": {},
                            "$else": {
                                "$throw": "The inviter's user record was not updated."
                            }
                        }
                    },
                    value: "$result.object.0"
                },
                invitee: {
                    result: {
                        "$db.execute": {
                            execute: "db.object.read",
                            array: "users",
                            filter: {
                                query: {
                                    email: "$actions.email"
                                },
                                limit: 1
                            }
                        }
                    },
                    checkSuccess: {
                        "$if.$result.success.$eq": {
                            "$false": {
                                "$throw": "Unable to look up the invited user."
                            }
                        }
                    },
                    userId: {
                        "$null": [
                            "$result.object.0.uuid",
                            ""
                        ]
                    }
                },
                origin: {
                    "$null": [
                        "$data.origin",
                        ""
                    ]
                },
                hostname: {
                    "$null": [
                        "$data.hostname",
                        "$payload.host"
                    ]
                },
                path: {
                    "$null": [
                        "$data.path",
                        "/auth/invite"
                    ]
                },
                inviteUrl: "{{$actions.origin}}{{$actions.path}}?email={{$actions.email}}&token={{$actions.inviteId}}&userId={{$actions.invitee.userId}}&name={{$actions.name}}",
                sendEmail: {
                    result: {
                        "$api.execute": {
                            execute: "api.postmark",
                            endpoint: "email",
                            method: "post",
                            data: {
                                From: "$data.from",
                                To: "$actions.email",
                                Subject: "{{$actions.name}} has invited you to join them",
                                HtmlBody: "<html><body><p>You have been invited to join {{$actions.name}}.</p><p><a href=\"{{$actions.inviteUrl}}\">Accept your invitation</a></p><p>This invitation link expires in 48 hours.</p></body></html>",
                                TextBody: "You have been invited to join {{$actions.name}}. Accept your invitation: {{$actions.inviteUrl}}",
                                MessageStream: "outbound"
                            }
                        }
                    },
                    checkError: {
                        "$if.$result.error.$exists": {
                            "$true": {
                                "$throw": "The invitation was saved, but the email could not be sent."
                            }
                        }
                    }
                },
                "$payload.success": true,
                "$payload.message": "Successfully sent invite"
            }
        }
    ]
};
