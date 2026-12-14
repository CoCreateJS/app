/**
 * Seeding Payload: webhooks collection
 *
 * Each webhook record is an executable AST configuration. The request stream
 * is consumed by the configuration itself, parsed into an event, processed,
 * and answered through the native response object.
 */
export default {
    "execute": "db.object.update",
    "array": "webhooks",
    "upsert": true,
    "object": [
        {
            "_id": "65f8cb557b39a3c1a8904e20",
            "apiId": "01a24cb43a697857b108f462a5c3e0e0", // Stripe API Provider Ref
            "path": "stripe/payments",
            "description": "Verifies Stripe signatures and applies successful PaymentIntent top-ups to the organization credit ledger.",
            "enabled": true,
            "chunks": [],
            "receive": {
                "$for": {
                    "$await": {
                        "$request": {
                            "chunk": {
                                "$chunks.push": "$chunk"
                            }
                        }
                    }
                }
            },
            "rawBody": {
                "$Buffer.concat": ["$chunks"]
            },
            "signatureParts": {
                "$header.stripe-signature.split": ","
            },
            "timestampParts": {
                "$signatureParts.0.split": "="
            },
            "receivedSignatureParts": {
                "$signatureParts.1.split": "="
            },
            "expectedSignature": {
                "$kms.createWebhookSignature": [
                    "$rawBody",
                    "$config.webhookSecret",
                    {
                        "timestamp": "$timestampParts.1",
                        "format": "stripe"
                    }
                ]
            },
            "receivedSignature": {
                "$concat": [
                    "t=",
                    "$timestampParts.1",
                    ",v1=",
                    "$receivedSignatureParts.1"
                ]
            },
            "authenticated": {
                "$kms.timingSafeEqual": [
                    "$expectedSignature",
                    "$receivedSignature"
                ]
            },
            "process": {
                "$if": {
                    "$authenticated": {
                        "$eq": {
                            "true": {
                                "event": {
                                    "$JSON.parse": {
                                        "$rawBody.toString": []
                                    }
                                },
                                "action": {
                                    "$if": {
                                        "$event.type": {
                                            "$eq": {
                                                "payment_intent.succeeded": {
                                                    "$server.usage.payment": {
                                                        "organizationId": "$event.data.object.metadata.organizationId",
                                                        "provider": "stripe",
                                                        "event_id": "$event.id",
                                                        "payment_intent_id": "$event.data.object.id",
                                                        "amount": "$event.data.object.amount_received",
                                                        "currency": "$event.data.object.currency",
                                                        "precision": 2,
                                                        "status": "$event.data.object.status",
                                                        "customer_id": "$event.data.object.customer",
                                                        "payment_method_id": "$event.data.object.payment_method",
                                                        "metadata": "$event.data.object.metadata"
                                                    }
                                                },
                                                "$else": null
                                            }
                                        }
                                    }
                                },
                                "status": {
                                    "$response.writeHead": [
                                        200,
                                        { "Content-Type": "application/json" }
                                    ]
                                },
                                "response": {
                                    "$response.end": "{\"received\":true}"
                                }
                            },
                            "$else": {
                                "status": {
                                    "$response.writeHead": [
                                        401,
                                        { "Content-Type": "application/json" }
                                    ]
                                },
                                "response": {
                                    "$response.end": "{\"error\":\"Invalid webhook signature\"}"
                                }
                            }
                        }
                    }
                }
            }
        },
        {
            "_id": "65f8cb557b39a3c1a8904e21",
            "apiId": "01a24cb43a69766a8db8ab56e894d2be", // Twilio API Provider Ref
            "path": "twilio/incoming-sms",
            "description": "Stores inbound Twilio SMS messages and responds with a TwiML acknowledgement.",
            "enabled": true,
            "chunks": [],
            "receive": {
                "$for": {
                    "$await": {
                        "$request": {
                            "chunk": {
                                "$chunks.push": "$chunk"
                            }
                        }
                    }
                }
            },
            "rawBody": {
                "$Buffer.concat": ["$chunks"]
            },
            "event": {
                "$searchParamsToObject": {
                    "$rawBody.toString": []
                }
            },
            "action": {
                "$db.execute": {
                    "execute": "db.object.create",
                    "array": "chat_messages",
                    "object": [
                        {
                            "sender_phone": "$event.From",
                            "message_body": "$event.Body",
                            "received_at": {
                                "$Date.now": []
                            }
                        }
                    ]
                }
            },
            "status": {
                "$response.writeHead": [
                    200,
                    { "Content-Type": "application/xml; charset=utf-8" }
                ]
            },
            "response": {
                "$response.end": {
                    "$concat": [
                        "<Response>",
                        "<Message>",
                        "Hello! We successfully received your SMS. Support ticket is registered.",
                        "</Message>",
                        "</Response>"
                    ]
                }
            }
        }
    ]
};
