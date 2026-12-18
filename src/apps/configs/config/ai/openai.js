/** OpenAI Provider seed for configs. */
export default {
    "execute": "db.object.update",
    "array": "configs",
    "upsert": true,
    "object": [
        {
            "uuid": "01a289d973d67a06bcd50922b9a69d7e",
            "type": "ai",
            "provider": "openai",
            "name": "OpenAI Provider",
            "enabled": true,
            "cluster": "*",
            "server": "*",
            "worker": "*",
            "config": {
                "providers.openai": {
                    "api": "openai",
                    "type": "openai",
                    "wireApi": "responses",
                    "models": {
                        "default": "gpt-5.6-terra",
                        "allowed": [
                            "gpt-5.6-terra",
                            "gpt-5.6-sol",
                            "gpt-5.6-luna",
                            "gpt-5.5",
                            "gpt-5.5-pro",
                            "gpt-5.4",
                            "gpt-5.4-pro",
                            "gpt-5.4-mini",
                            "gpt-5.4-nano",
                            "gpt-5.3-codex",
                            "gpt-5.2",
                            "gpt-5.2-pro",
                            "gpt-5.1",
                            "gpt-5-pro",
                            "gpt-5",
                            "gpt-5-mini",
                            "gpt-4.1"
                        ]
                    }
                }
            }
        }
    ]
};
