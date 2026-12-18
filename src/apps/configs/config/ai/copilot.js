/** Copilot AI Provider seed for configs. */
export default {
    "execute": "db.object.update",
    "array": "configs",
    "upsert": true,
    "object": [
        {
            "uuid": "01a289d973d670b398a3d73552671ba1",
            "type": "ai",
            "provider": "copilot",
            "name": "Copilot AI Provider",
            "enabled": true,
            "cluster": "*",
            "server": "*",
            "worker": "*",
            "config": {
                "providers.copilot": {
                    "api": "copilot",
                    "type": "copilot",
                    "models": {
                        "default": "gpt-5-mini",
                        "allowed": [
                            "gpt-5-mini"
                        ]
                    }
                }
            }
        }
    ]
};
