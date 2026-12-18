/** External persistence workflow for CoCreateDB leaves. */
export default {
    execute: "db.object.update",
    array: "workflows",
    upsert: true,
    object: [
        {
            uuid: "01a289d973d872a7825250116a64704b",
            name: "db.persist",
            enabled: true,
            description: "Persists CoCreateDB leaf snapshots to the configured AWS S3 bucket. Configure region, bucket and prefix on this workflow and AWS credentials on the aws API record.",
            provider: "aws",
            region: "",
            bucket: "",
            prefix: "cocreatedb",
            actions: {
                validateRegion: {
                    "$if.$workflow.region.$eq": {
                        "": { "$throw": "Configure an AWS region on the db.persist workflow." }
                    }
                },
                validateBucket: {
                    "$if.$workflow.bucket.$eq": {
                        "": { "$throw": "Configure an AWS bucket on the db.persist workflow." }
                    }
                },
                request: {
                    "$if.$data.execute.$eq": {
                        "persistence.upsert": {
                            "$api.execute": {
                                execute: "api.aws",
                                method: "put",
                                endpoint: "db-upsert-leaf",
                                region: "$workflow.region",
                                bucket: "$workflow.bucket",
                                prefix: "$workflow.prefix",
                                uuid: "$data.persistence.uuid",
                                data: "$data.persistence"
                            }
                        },
                        "persistence.delete": {
                            "$api.execute": {
                                execute: "api.aws",
                                method: "delete",
                                endpoint: "db-delete-leaf",
                                region: "$workflow.region",
                                bucket: "$workflow.bucket",
                                prefix: "$workflow.prefix",
                                uuid: "$data.persistence.uuid"
                            }
                        },
                        "$else": { "$throw": "Unsupported CoCreateDB persistence method." }
                    }
                },
                checkResponse: {
                    "$if.$actions.request.error.$exists": {
                        "$true": {
                            "$if.$actions.request.error.length.$gt": {
                                "0": { "$throw": "AWS S3 persistence request failed." }
                            }
                        }
                    }
                }
            }
        }
    ]
};
