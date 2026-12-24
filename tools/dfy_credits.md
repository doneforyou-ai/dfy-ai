# dfy_credits

`GET /credits`

Read the organization's spendable credit balance after holds.

## Response

- HTTP 200 `availableAu`

Run `node clips.mjs` for the four reads. See the [clips examples and optional reservation](../examples/clips.md). Starting a clip batch is not available through the API yet. You can reserve an upload, estimate and follow a batch.

## Example

**curl**

```bash
curl "https://dashboard.doneforyou.com/api/external/v1/credits" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.credits()
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.get(
    "https://dashboard.doneforyou.com/api/external/v1/credits",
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
  "availableAu": 92
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
