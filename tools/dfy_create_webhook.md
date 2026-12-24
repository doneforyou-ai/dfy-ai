# dfy_create_webhook

`POST /webhooks`

Register a destination for approved events. Blog completion requires a separately approved destination. Verify the signature on every delivery.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `url` (string, required)
- `events` (array, required)
- `auThreshold` (integer, optional)

## Response

- HTTP 201 `webhook`, `signingSecret`, `message`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/webhooks" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.invalid/hooks/dfy", "events": ["blog.draft.completed"]}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.createWebhook({
  url: 'https://example.invalid/hooks/dfy',
  events: ['blog.draft.completed'],
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/webhooks",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    json={
        "url": "https://example.invalid/hooks/dfy",
        "events": [
            "blog.draft.completed"
        ]
    },
    allow_redirects=False,
    timeout=90,
)
response.raise_for_status()
print(response.json())
```

**Response** `201`

```json
{
  "webhook": {
    "id": "wh_7d31",
    "url": "https://example.invalid/hooks/dfy",
    "secretPrefix": "whsec_a1b2",
    "events": [
      "blog.draft.completed"
    ],
    "auThreshold": null,
    "isActive": true,
    "createdAt": "2026-12-23T16:00:00Z"
  },
  "signingSecret": "shown-once-store-it-in-your-secret-manager",
  "message": "Save the signing secret now. It is shown once."
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
