# dfy_revoke_webhook

`DELETE /webhooks/{id}`

Stop event delivery to a registered webhook.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- path `id` (required)

## Response

- HTTP 200 `id`, `revoked`

## Example

**curl**

```bash
curl -X DELETE "https://dashboard.doneforyou.com/api/external/v1/webhooks/wh_7d31" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.revokeWebhook({
  id: 'wh_7d31',
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.delete(
    "https://dashboard.doneforyou.com/api/external/v1/webhooks/wh_7d31",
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
  "id": "wh_7d31",
  "revoked": true
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
