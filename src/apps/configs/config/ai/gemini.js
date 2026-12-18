/** Gemini Provider seed for configs. */
export default {
    "execute": "db.object.update",
    "array": "configs",
    "upsert": true,
    "object": [
        {
            "uuid": "01a289d973d672fbb3be13a22ca67cc8",
            "type": "ai",
            "provider": "gemini",
            "name": "Gemini Provider",
            "enabled": true,
            "cluster": "*",
            "server": "*",
            "worker": "*",
            "config": {
                "providers.gemini": {
                    "api": "gemini",
                    "type": "gemini",
                    "wireApi": "chat-completions",
                    "models": {
                        "default": "gemini-3.8-flash",
                        "allowed": [
                            "gemini-3.8-flash",
                            "gemini-3.1-pro-preview"
                        ]
                    }
                }
            }
        }
    ]
};
