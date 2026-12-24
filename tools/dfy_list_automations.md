# dfy_list_automations

`GET /automations`

List your active automations and their status.

## Inputs

- query `includeInactive` (optional)

## Response

- HTTP 200 `automations`

## Example

**curl**

```bash
curl "https://dashboard.doneforyou.com/api/external/v1/automations?includeInactive=false" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.listAutomations({
  includeInactive: 'false',
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.get(
    "https://dashboard.doneforyou.com/api/external/v1/automations?includeInactive=false",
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
  "automations": [
    {
      "id": "au_12",
      "type": "email",
      "name": "New lead welcome",
      "status": "active",
      "lastRunAt": "2026-12-23T09:00:00Z",
      "updatedAt": "2026-12-01T12:00:00Z"
    }
  ]
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
