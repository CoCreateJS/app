/** Global CoCreate Agent tool definitions. */
export default {
    execute: "db.object.update",
    array: "configs",
    upsert: true,
    object: [
        {
            uuid: "01a289d973d67f74b88f771266a4f030",
            type: "agent",
            provider: "system",
            name: "CoCreate Agent Global Tools",
            enabled: true,
            cluster: "*",
            server: "*",
            worker: "*",
            config: {
                tools: [
                    {
                        name: "introspect",
                        path: "agent.introspect",
                        execute: "agent.introspect",
                        description: "Discover server capabilities using dot notation.",
                        parameters: { type: "object", properties: { path: { type: "string" } } }
                    },
                    {
                        name: "readTools",
                        path: "agent.tools.read",
                        execute: "agent.tools.read",
                        description: "Retrieve global, model and conversation tools. Optionally select a scope.",
                        parameters: {
                            type: "object",
                            properties: { scope: { type: "string", enum: ["global", "model", "conversation"] } }
                        }
                    },
                    {
                        name: "upsertTool",
                        path: "agent.tools.upsert",
                        execute: "agent.tools.upsert",
                        description: "Create or improve a reusable tool in model or conversation scope.",
                        parameters: {
                            type: "object",
                            properties: {
                                scope: { type: "string", enum: ["model", "conversation"] },
                                name: { type: "string" },
                                tool: {
                                    type: "object",
                                    properties: {
                                        description: { type: "string" },
                                        path: { type: "string" },
                                        method: { type: "string" },
                                        parameters: { type: "object" }
                                    },
                                    required: ["description", "path", "method", "parameters"]
                                }
                            },
                            required: ["scope", "name", "tool"]
                        }
                    },
                    {
                        name: "deleteTool",
                        path: "agent.tools.delete",
                        execute: "agent.tools.delete",
                        description: "Delete a tool from model or conversation scope.",
                        parameters: {
                            type: "object",
                            properties: {
                                scope: { type: "string", enum: ["model", "conversation"] },
                                name: { type: "string" }
                            },
                            required: ["scope", "name"]
                        }
                    },
                    {
                        name: "readContext",
                        path: "agent.context.read",
                        execute: "agent.context.read",
                        description: "Retrieve global, model and conversation context. Optionally select a scope.",
                        parameters: {
                            type: "object",
                            properties: { scope: { type: "string", enum: ["global", "model", "conversation"] } }
                        }
                    },
                    {
                        name: "upsertContext",
                        path: "agent.context.upsert",
                        execute: "agent.context.upsert",
                        description: "Preserve or refine knowledge in model or conversation scope.",
                        parameters: {
                            type: "object",
                            properties: {
                                scope: { type: "string", enum: ["model", "conversation"] },
                                name: { type: "string" },
                                context: { type: "array", items: { type: "string" } }
                            },
                            required: ["scope", "name", "context"]
                        }
                    },
                    {
                        name: "deleteContext",
                        path: "agent.context.delete",
                        execute: "agent.context.delete",
                        description: "Remove outdated or unnecessary model or conversation context.",
                        parameters: {
                            type: "object",
                            properties: {
                                scope: { type: "string", enum: ["model", "conversation"] },
                                name: { type: "string" }
                            },
                            required: ["scope", "name"]
                        }
                    }
                ]
            }
        }
    ]
};
