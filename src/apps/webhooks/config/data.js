/* Explicit webhook execution definitions. */
export default {
  "execute": "db.object.update",
  "array": "webhooks",
  "upsert": true,
  "object": [
    {
      "apiId": "01a24cb43a697857b108f462a5c3e0e0",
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
        "$Buffer.concat": [
          "$chunks"
        ]
      },
      "signatureParts": {
        "$header.stripe-signature.split": ","
      },
      "timestampParts": {
        "$signatureParts.0.split": "="
      },
      "expectedSignature": {
        "$kms.security.createWebhookSignature": [
          "$rawBody",
          "$apiConfig.webhookSecret",
          {
            "timestamp": "$timestampParts.1",
            "format": "stripe"
          }
        ]
      },
      "receivedSignature": "$header.stripe-signature",
      "authenticated": {
        "$kms.security.timingSafeEqual": [
          "$expectedSignature",
          "$receivedSignature"
        ]
      },
      "process": {
        "$if.$authenticated.$eq": {
          "$else": {
            "status": {
              "$response.writeHead": [
                401,
                {
                  "Content-Type": "application/json"
                }
              ]
            },
            "response": {
              "$response.end": "{\"error\":\"Invalid webhook signature\"}"
            }
          },
          "$true": {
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
                {
                  "Content-Type": "application/json"
                }
              ]
            },
            "response": {
              "$response.end": "{\"received\":true}"
            }
          }
        }
      },
      "uuid": "01a2760bf45871979ba84feed42d420b"
    },
    {
      "apiId": "01a24cb43a69766a8db8ab56e894d2be",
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
        "$Buffer.concat": [
          "$chunks"
        ]
      },
      "formData": {
        "$URLSearchParams": [
          {
            "$rawBody.toString": []
          }
        ]
      },
      "senderPhone": {
        "$formData.get": [
          "From"
        ]
      },
      "messageBody": {
        "$formData.get": [
          "Body"
        ]
      },
      "receivedAt": {
        "$Date.now": []
      },
      "action": {
        "$db.execute": {
          "execute": "db.object.create",
          "array": "chat_messages",
          "object": [
            {
              "sender_phone": "$senderPhone",
              "message_body": "$messageBody",
              "received_at": "$receivedAt"
            }
          ]
        }
      },
      "status": {
        "$response.writeHead": [
          200,
          {
            "Content-Type": "application/xml; charset=utf-8"
          }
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
      },
      "uuid": "01a2760bf4587b0f9b2bd0b476d83b58"
    },
    {
      "apiId": "01a24cb43a697857b108f462a5c3e0e0",
      "path": "stripe/payments",
      "description": "Receives Stripe webhook events (payment_intent.*). Verifies signature if webhook signing secret is configured; stores raw event to stripe_events collection for async processing.",
      "enabled": true,
      "rawBody": true,
      "notes": "Do not store webhook signing secret here. To enable signature verification, provide the webhook signing secret via the secure credential card and I will wire verification logic.",
      "storeEvent": true,
      "uuid": "01a2760bf459755488b8e7bf259643ae"
    }
  ]
};
