/** User invitation workflow, extracted from the Users server invite handler. */
export default {
    execute: "db.object.update",
    array: "workflows",
    upsert: true,
    object: [
        {
            uuid: "01a289d973d9762d93722d02b1291687",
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
                inviteUrl: "$actions.origin$actions.path?email=$actions.email&token=$actions.inviteId&userId=$actions.invitee.userId&name=$actions.name",
                sendEmail: {
                    result: {
                        "$api.execute": {
                            execute: "api.postmark",
                            endpoint: "email",
                            method: "post",
                            data: {
                                From: "$data.from",
                                To: "$actions.email",
                                Subject: "$actions.name has invited you to join them",
                                HtmlBody: "<html><body><p>You have been invited to join $actions.name.</p><p><a href=\"$actions.inviteUrl\">Accept your invitation</a></p><p>This invitation link expires in 48 hours.</p></body></html>",
                                TextBody: "You have been invited to join $actions.name. Accept your invitation: $actions.inviteUrl",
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
        },
        {
            uuid: "01a289d973d87a418a606b8224dfe401",
            name: "signUp",
            description: "Creates a user profile and its user credential through a workflow.",
            enabled: true,
            actions: {
                input: { "$null": ["$data.0", "$data"] },
                profile: { "$null": ["$actions.input.user.object.0", "$actions.input.user.object"] },
                email: { "$null": ["$actions.profile.email", "$actions.input.userKey.object.email"] },
                checkCredentials: {
                    "$if.$actions.email.$exists": {
                        "$true": {},
                        "$else": { "$throw": "An email address is required for sign-up." }
                    }
                },
                checkPassword: {
                    "$if.$actions.input.userKey.object.password.$exists": {
                        "$true": {},
                        "$else": { "$throw": "A password is required for sign-up." }
                    }
                },
                duplicate: {
                    result: {
                        "$db.execute": {
                            execute: "db.object.read",
                            array: "keys",
                            filter: {
                                query: {
                                    $or: [
                                        { email: "$actions.email" },
                                        { key: "$actions.profile.uuid" }
                                    ]
                                },
                                limit: 1
                            }
                        }
                    },
                    checkError: {
                        "$if.$result.success.$eq": {
                            "$false": { "$throw": "Unable to check whether the account already exists." }
                        }
                    },
                    checkDuplicate: {
                        "$if.$result.object.0.$exists": {
                            "$true": { "$throw": "An account with these details already exists." }
                        }
                    }
                },
                profileObject: {
                    "$Object.assign": [
                        "$actions.profile",
                        { password: null }
                    ]
                },
                createdProfile: {
                    result: {
                        "$db.execute": {
                            execute: "db.object.create",
                            array: "$actions.input.user.array",
                            object: "$actions.profileObject"
                        }
                    },
                    checkRecord: {
                        "$if.$result.object.0.uuid.$exists": {
                            "$true": {},
                            "$else": { "$throw": "Account creation failed at profile stage." }
                        }
                    },
                    userId: "$result.object.0.uuid"
                },
                createdCredential: {
                    result: {
                        "$db.execute": {
                            execute: "db.object.create",
                            array: "keys",
                            object: {
                                "$Object.assign": [
                                    "$actions.input.userKey.object",
                                    {
                                        type: "user",
                                        userId: "$actions.createdProfile.userId",
                                        key: "$actions.createdProfile.userId",
                                        email: "$actions.email",
                                        array: "$actions.input.user.array"
                                    }
                                ]
                            }
                        }
                    },
                    checkRecord: {
                        "$if.$result.object.0.uuid.$exists": {
                            "$true": {},
                            "$else": { "$throw": "Account creation failed at credential stage." }
                        }
                    }
                },
                "$payload.userId": "$actions.createdProfile.userId",
                "$payload.message": "Sign-up successful"
            }
        },
        {
            uuid: "01a289d973d87a418a606b8224dfe402",
            name: "signIn",
            description: "Checks user credentials, creates a client session, and returns its token.",
            enabled: true,
            actions: {
                input: { "$null": ["$data.0", "$data"] },
                checkClient: {
                    "$if.$payload.clientId.$exists": {
                        "$true": {},
                        "$else": { "$throw": "Sign-in requires a client ID." }
                    }
                },
                credential: {
                    result: {
                        "$db.execute": {
                            execute: "db.object.read",
                            array: "keys",
                            filter: {
                                query: {
                                    type: { "$in": ["user", "password"] },
                                    email: "$actions.input.email",
                                    password: "$actions.input.password"
                                },
                                limit: 1
                            }
                        }
                    },
                    checkError: {
                        "$if.$result.success.$eq": {
                            "$false": { "$throw": "Sign-in credential lookup failed." }
                        }
                    },
                    userId: { "$null": ["$result.object.0.userId", "$result.object.0.key"] },
                    checkUser: {
                        "$if.$actions.credential.userId.$exists": {
                            "$true": {},
                            "$else": { "$throw": "Email or password is incorrect." }
                        }
                    }
                },
                userKey: {
                    result: {
                        "$db.execute": {
                            execute: "db.object.read",
                            array: "keys",
                            filter: {
                                query: {
                                    type: { "$in": ["user", "password"] },
                                    $or: [
                                        { userId: "$actions.credential.userId" },
                                        { key: "$actions.credential.userId" }
                                    ]
                                },
                                limit: 1
                            }
                        }
                    },
                    checkRecord: {
                        "$if.$result.object.0.uuid.$exists": {
                            "$true": {},
                            "$else": { "$throw": "Unable to resolve the user credential record." }
                        }
                    },
                    value: "$result.object.0"
                },
                token: {
                    value: { "$kms.generateApiKey": [{ prefix: "", byteLength: 32, encoding: "base64url" }] },
                    checkGenerated: {
                        "$if.$actions.token.value.apiKey.$exists": {
                            "$true": {},
                            "$else": { "$throw": "Unable to create a sign-in session." }
                        }
                    }
                },
                clients: {
                    "$Object.assign": [
                        { "$null": ["$actions.userKey.value.clients", {}] },
                        {
                            "$Object.fromEntries": [[
                                "$payload.clientId",
                                {
                                    session: {
                                        token: "$actions.token.value.hashedKey",
                                        expires: "$(Date.now() + 2592000000)"
                                    }
                                }
                            ]]
                        }
                    ]
                },
                savedSession: {
                    result: {
                        "$db.execute": {
                            execute: "db.object.update",
                            array: "keys",
                            object: {
                                $update: {
                                    $set: {
                                        userId: "$actions.credential.userId",
                                        clients: "$actions.clients",
                                        type: "user"
                                    }
                                }
                            },
                            filter: {
                                query: {
                                    uuid: "$actions.userKey.value.uuid",
                                    type: { "$in": ["user", "password"] }
                                },
                                limit: 1
                            }
                        }
                    },
                    checkSaved: {
                        "$if.$result.object.0.uuid.$exists": {
                            "$true": {},
                            "$else": { "$throw": "Sign-in session persistence failed." }
                        }
                    }
                },
                "$payload.userId": "$actions.credential.userId",
                "$payload.token": "$actions.token.value.apiKey",
                "$payload.message": "Sign-in successful"
            }
        },
        {
            uuid: "01a289d973d87a418a606b8224dfe403",
            name: "forgotPassword",
            description: "Creates a password recovery token and sends the account recovery email.",
            enabled: true,
            actions: {
                input: { "$null": ["$data.0", "$data"] },
                checkEmail: {
                    "$if.$actions.input.email.$regex": {
                        "\\S": "$actions.input.email",
                        "$else": { "$throw": "An email address is required." }
                    }
                },
                recoveryId: { "$uuid": [] },
                credential: {
                    result: {
                        "$db.execute": {
                            execute: "db.object.update",
                            array: "keys",
                            object: { recoveryId: "$actions.recoveryId" },
                            filter: { query: { email: "$actions.input.email" }, limit: 1 }
                        }
                    },
                    checkError: {
                        "$if.$result.success.$eq": {
                            "$false": { "$throw": "Unable to create a password recovery request." }
                        }
                    },
                    checkRecord: {
                        "$if.$result.object.0.uuid.$exists": {
                            "$true": {},
                            "$else": { "$throw": "Email does not exist." }
                        }
                    },
                    value: "$result.object.0"
                },
                origin: { "$null": ["$actions.input.origin", ""] },
                path: { "$null": ["$actions.input.path", "/auth/password"] },
                resetUrl: "$actions.origin$actions.path?email=$actions.input.email&token=$actions.recoveryId&recoveryId=$actions.recoveryId",
                email: {
                    result: {
                        "$api.execute": {
                            execute: "api.postmark",
                            endpoint: "email",
                            method: "post",
                            data: {
                                From: "$actions.input.from",
                                To: "$actions.input.email",
                                Subject: "Reset Your Password",
                                HtmlBody: "<html><body><p>We received a request to reset your password.</p><p><a href=\"$actions.resetUrl\">Reset your password</a></p><p>If you did not request this, you can ignore this email.</p></body></html>",
                                TextBody: "We received a request to reset your password. Reset it here: $actions.resetUrl",
                                MessageStream: "outbound"
                            }
                        }
                    },
                    checkError: {
                        "$if.$result.error.$exists": {
                            "$true": { "$throw": "The recovery token was saved, but the email could not be sent." }
                        }
                    }
                },
                "$payload.message": "Password reset email sent"
            }
        }
    ]
};
