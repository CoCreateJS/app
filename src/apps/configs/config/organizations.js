/********************************************************************************
 * Copyright (C) 2026 CoCreate and Contributors.
 *
 * Licensed under GNU AGPLv3.
 ********************************************************************************/

/** Managed organization repository provisioning configuration. */
export default {
    "execute": "db.object.update",
    "array": "configs",
    "upsert": true,
    "object": {
        "uuid": "01a289d973d670b398a3d73552671ba1",
        "type": "organizations",
        "name": "Managed Organization Provisioning",
        "enabled": true,
        "cluster": "*",
        "server": "*",
        "worker": "*",
        "config": {
            "enabled": true,
            "storageWorkflow": "createManagedMongoDB",
            "organizationWorkflow": "createOrganization",
            "onboardingWorkflow": "onboardOrganization",
            "storageProvisioning": {
                "cloudProvider": "AWS",
                "regionName": "US_EAST_1",
                "cidrBlock": ""
            },
            "clusterProvisioning": {
                "scaleIn": { "minClusterSize": 0 }
            },
            "repositoryWorkflow": "createRepository",
            "repositoryProvisioning": {
                "api": "github-organizations",
                "templateOwner": "CoCreateJS",
                "templateRepository": "app-template"
            }
        }
    }
};
