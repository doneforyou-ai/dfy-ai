# dfy_list_webhooks

`GET /webhooks`

List all registered webhook endpoints for this organization, including their subscribed event types and active status. The signing secret is never returned; only the first 12 characters (secretPrefix) are shown for identification.

## Response

- HTTP 200 `webhooks`

## Example

**curl**

```bash
curl "https://dashboard.doneforyou.com/api/external/v1/webhooks" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.listWebhooks()
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.get(
    "https://dashboard.doneforyou.com/api/external/v1/webhooks",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    allow_redirects=False,
    timeout=90,
)
response.raise_for_status()
print(response.json())
```

**Response** `200`

```json
{
  "webhooks": [
    {
      "id": "wh_7d31",
      "url": "https://example.invalid/hooks/dfy",
      "secretPrefix": "whsec_a1b2",
      "events": [
        "blog.draft.completed"
      ],
      "auThreshold": null,
      "isActive": true,
      "createdAt": "2026-12-23T16:00:00Z"
    }
  ]
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
