/* Provider configuration records synchronized from seedCoCreateDB/apis.json. */
export const seedApisPayload = {
  "execute": "db.object.update",
  "array": "apis",
  "upsert": true,
  "object": [
    {
      "description": "Default CoCreate platform MongoDB storage connection.",
      "enabled": true,
      "name": "mongodb",
      "provider": "mongodb",
      "type": "storage",
      "icon": "/assets/images/providers/.svg",
      "connectionString": "",
      "uuid": "01a24cb43a6975dcba94b193cecb19da",
      "headers": {}
    },
    {
      "description": "MySQL storage connection.",
      "enabled": false,
      "name": "MySQL",
      "provider": "mysql",
      "type": "storage",
      "connectionUri": "",
      "icon": "/assets/images/providers/mysql.svg",
      "uuid": "01a24cb43a69777c84725e4542771fac",
      "headers": {}
    },
    {
      "description": "PostgreSQL storage connection.",
      "enabled": false,
      "name": "PostgreSQL",
      "provider": "postgresql",
      "type": "storage",
      "connectionUri": "",
      "icon": "/assets/images/providers/postgresql.svg",
      "uuid": "01a24cb43a697f43bfd8931a563eca6e",
      "headers": {}
    },
    {
      "description": "SQLite / libSQL storage connection.",
      "enabled": false,
      "name": "SQLite / libSQL",
      "provider": "sqlite",
      "type": "storage",
      "authToken": "",
      "databaseUrl": "",
      "icon": "/assets/images/providers/sqlite.svg",
      "uuid": "01a24cb43a697c55acc8ce53b2659c14",
      "headers": {}
    },
    {
      "description": "Firestore storage connection.",
      "enabled": false,
      "name": "Firestore",
      "provider": "firestore",
      "type": "storage",
      "clientEmail": "",
      "privateKey": "",
      "projectId": "",
      "icon": "/assets/images/providers/firestore.svg",
      "uuid": "01a24cb43a6978c69b9999c65a2400ca",
      "headers": {}
    },
    {
      "description": "DynamoDB storage connection.",
      "enabled": false,
      "name": "DynamoDB",
      "provider": "dynamodb",
      "type": "storage",
      "avatar": [
        {
          "file_id": "6a99b2a1ab1160289a53ec40",
          "pathname": "/assets/images/Gemini_Generated_Image_m8pkpwm8pkpwm8pk.png",
          "src": "/assets/images/Gemini_Generated_Image_m8pkpwm8pkpwm8pk.png",
          "name": "Gemini_Generated_Image_m8pkpwm8pkpwm8pk.png"
        }
      ],
      "accessKeyId": "",
      "region": "",
      "secretAccessKey": "",
      "icon": "/assets/images/providers/dynamodb.svg",
      "uuid": "01a24cb43a697f239c7226580f896267",
      "headers": {}
    }
  ]
};
