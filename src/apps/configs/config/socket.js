/********************************************************************************
 * Copyright (C) 2026 CoCreate and Contributors.
 *
 * Licensed under GNU AGPLv3.
 ********************************************************************************/

/** Socket server defer policy, stored in the `configs` array. */
export default {
    execute: "db.object.update",
    array: "configs",
    upsert: true,
    object: [
        {
            uuid: "01a289d973d67774b50377c49b791c75",
            type: "socket",
            name: "Socket Defer Configuration",
            enabled: true,
            cluster: "*",
            server: "*",
            worker: "*",
            config: {
                defer: {
                    memory: { on: 85, off: 80 },
                    duration: 3000
                }
            }
        }
    ]
};
