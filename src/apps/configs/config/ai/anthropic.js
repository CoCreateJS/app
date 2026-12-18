/** Anthropic Claude provider seed for CoCreate AI configuration. */
export default {
    execute: "db.object.update",
    array: "configs",
    upsert: true,
    object: [
        {
            uuid: "01a289d973d67918b6f14847707f62aa",
            type: "ai",
            provider: "anthropic",
            name: "Anthropic Provider",
            enabled: true,
            cluster: "*",
            server: "*",
            worker: "*",
            config: {
                "providers.anthropic": {
                    api: "Claude",
                    type: "anthropic",
                    wireApi: "messages",
                    models: {
                        default: "claude-sonnet-5",
                        allowed: [
                            "claude-sonnet-5",
                            "claude-opus-5",
                            "claude-haiku-4-5-20251001"
                        ]
                    }
                }
            }
        }
    ]
};
