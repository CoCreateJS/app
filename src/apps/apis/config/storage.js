/* Provider configuration records synchronized from seedCoCreateDB/apis.json. */
export const seedApisPayload = {
  execute: 'db.object.update',
  array: 'apis',
  upsert: true,
  object: [
  {
    "description": "Default CoCreate platform MongoDB storage connection.",
    "enabled": true,
    "name": "mongodb",
    "provider": "mongodb",
    "type": "storage",
    "icon": "/assets/images/providers/.svg",
    "connectionString": "",
    "UUID": "01a24cb43a6975dcba94b193cecb19da",
    "_id": "01a24cb43a6975dcba94b193cecb19da",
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
    "UUID": "01a24cb43a69777c84725e4542771fac",
    "_id": "01a24cb43a69777c84725e4542771fac",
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
    "UUID": "01a24cb43a697f43bfd8931a563eca6e",
    "_id": "01a24cb43a697f43bfd8931a563eca6e",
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
    "UUID": "01a24cb43a697c55acc8ce53b2659c14",
    "_id": "01a24cb43a697c55acc8ce53b2659c14",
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
    "UUID": "01a24cb43a6978c69b9999c65a2400ca",
    "_id": "01a24cb43a6978c69b9999c65a2400ca",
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
    "UUID": "01a24cb43a697f239c7226580f896267",
    "_id": "01a24cb43a697f239c7226580f896267",
    "uuid": "01a24cb43a697f239c7226580f896267",
    "headers": {}
  }
]
};

export default seedApisPayload;
