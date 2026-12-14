/* Provider configuration records synchronized from seedCoCreateDB/apis.json. */
export const seedApisPayload = {
  "execute": "db.object.update",
  "array": "apis",
  "upsert": true,
  "object": [
    {
      "description": "OpenAI LLM Integration Pipeline. Powers intelligent content completion, conversational agents, vector searches, and structured JSON parsing engines directly within our multi-tenant microservices.",
      "headers": {
        "Authorization": {
          "$concat": [
            [
              "Bearer ",
              "$apiConfig.key"
            ]
          ]
        }
      },
      "name": "openai",
      "url": "https://api.openai.com/v1",
      "enabled": true,
      "provider": "openai",
      "pricing": [
        {
          "meter": "input_tokens",
          "model": "gpt-5.6-terra",
          "unit": 1000000,
          "amount": 2000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_read_tokens",
          "model": "gpt-5.6-terra",
          "unit": 1000000,
          "amount": 200000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_write_tokens",
          "model": "gpt-5.6-terra",
          "unit": 1000000,
          "amount": 2500000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5.6-terra",
          "unit": 1000000,
          "amount": 12000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5.6-sol",
          "unit": 1000000,
          "amount": 4000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_read_tokens",
          "model": "gpt-5.6-sol",
          "unit": 1000000,
          "amount": 400000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_write_tokens",
          "model": "gpt-5.6-sol",
          "unit": 1000000,
          "amount": 5000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5.6-sol",
          "unit": 1000000,
          "amount": 20000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5.6-luna",
          "unit": 1000000,
          "amount": 200000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_read_tokens",
          "model": "gpt-5.6-luna",
          "unit": 1000000,
          "amount": 20000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_write_tokens",
          "model": "gpt-5.6-luna",
          "unit": 1000000,
          "amount": 250000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5.6-luna",
          "unit": 1000000,
          "amount": 1200000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5.5",
          "unit": 1000000,
          "amount": 5000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_read_tokens",
          "model": "gpt-5.5",
          "unit": 1000000,
          "amount": 500000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5.5",
          "unit": 1000000,
          "amount": 30000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5.5-pro",
          "unit": 1000000,
          "amount": 30000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5.5-pro",
          "unit": 1000000,
          "amount": 180000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5.4",
          "unit": 1000000,
          "amount": 2500000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_read_tokens",
          "model": "gpt-5.4",
          "unit": 1000000,
          "amount": 250000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5.4",
          "unit": 1000000,
          "amount": 15000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5.4-pro",
          "unit": 1000000,
          "amount": 30000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5.4-pro",
          "unit": 1000000,
          "amount": 180000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5.4-mini",
          "unit": 1000000,
          "amount": 750000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_read_tokens",
          "model": "gpt-5.4-mini",
          "unit": 1000000,
          "amount": 75000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5.4-mini",
          "unit": 1000000,
          "amount": 4500000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5.4-nano",
          "unit": 1000000,
          "amount": 200000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_read_tokens",
          "model": "gpt-5.4-nano",
          "unit": 1000000,
          "amount": 20000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5.4-nano",
          "unit": 1000000,
          "amount": 1250000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5.3-codex",
          "unit": 1000000,
          "amount": 1750000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_read_tokens",
          "model": "gpt-5.3-codex",
          "unit": 1000000,
          "amount": 175000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5.3-codex",
          "unit": 1000000,
          "amount": 14000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5.2",
          "unit": 1000000,
          "amount": 1750000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_read_tokens",
          "model": "gpt-5.2",
          "unit": 1000000,
          "amount": 175000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5.2",
          "unit": 1000000,
          "amount": 14000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5.2-pro",
          "unit": 1000000,
          "amount": 21000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5.2-pro",
          "unit": 1000000,
          "amount": 168000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5.1",
          "unit": 1000000,
          "amount": 1250000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_read_tokens",
          "model": "gpt-5.1",
          "unit": 1000000,
          "amount": 125000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5.1",
          "unit": 1000000,
          "amount": 10000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5-pro",
          "unit": 1000000,
          "amount": 15000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5-pro",
          "unit": 1000000,
          "amount": 120000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5",
          "unit": 1000000,
          "amount": 1250000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_read_tokens",
          "model": "gpt-5",
          "unit": 1000000,
          "amount": 125000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5",
          "unit": 1000000,
          "amount": 10000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-5-mini",
          "unit": 1000000,
          "amount": 250000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_read_tokens",
          "model": "gpt-5-mini",
          "unit": 1000000,
          "amount": 25000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5-mini",
          "unit": 1000000,
          "amount": 2000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "input_tokens",
          "model": "gpt-4.1",
          "unit": 1000000,
          "amount": 2000000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_read_tokens",
          "model": "gpt-4.1",
          "unit": 1000000,
          "amount": 500000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-4.1",
          "unit": 1000000,
          "amount": 8000000,
          "currency": "USD",
          "precision": 6
        }
      ],
      "type": "ai",
      "icon": "/assets/images/providers/openai.svg",
      "key": "",
      "status": "active",
      "uuid": "01a24cb43a697c0d88ba6ef1f0949597"
    },
    {
      "description": "Google Gemini integration through its OpenAI-compatible API endpoint.",
      "enabled": true,
      "headers": {
        "Authorization": {
          "$concat": [
            [
              "Bearer ",
              "$apiConfig.key"
            ]
          ]
        },
        "content-type": "application/json"
      },
      "name": "gemini",
      "provider": "gemini",
      "url": "https://generativelanguage.googleapis.com/v1beta/openai",
      "type": "ai",
      "icon": "/assets/images/providers/gemini.svg",
      "uuid": "01a24cb43a6973649f10afe9b75887ce"
    },
    {
      "description": "GitHub Copilot SDK authentication. The key is supplied directly to CopilotClient as its GitHub token.",
      "enabled": true,
      "name": "copilot",
      "provider": "copilot",
      "pricing": [
        {
          "meter": "input_tokens",
          "model": "gpt-5-mini",
          "unit": 1000000,
          "amount": 250000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "cache_read_tokens",
          "model": "gpt-5-mini",
          "unit": 1000000,
          "amount": 25000,
          "currency": "USD",
          "precision": 6
        },
        {
          "meter": "output_tokens",
          "model": "gpt-5-mini",
          "unit": 1000000,
          "amount": 2000000,
          "currency": "USD",
          "precision": 6
        }
      ],
      "type": "ai",
      "icon": "/assets/images/providers/copilot.svg",
      "uuid": "01a24cb43a697e66a82d6bff1c17db4f",
      "headers": {}
    },
    {
      "description": "Anthropic Claude API connection.",
      "enabled": false,
      "headers": {
        "x-api-key": "$apiConfig.key",
        "anthropic-version": "2023-06-01",
        "content-type": "application/json"
      },
      "name": "Claude",
      "provider": "anthropic",
      "type": "ai",
      "url": "https://api.anthropic.com/v1",
      "icon": "/assets/images/providers/anthropic.svg",
      "uuid": "01a24cb43a6975db88f9f08123955519"
    }
  ]
};
