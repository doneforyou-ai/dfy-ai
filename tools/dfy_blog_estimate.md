# dfy_blog_estimate

`GET /blog/estimate`

Get the credit quote for one review draft. Requires blog scope. No charge.

## Response

- HTTP 200 `quotedAu`

Run `node blog.mjs` from the export root. Review the [example and confirmation steps](../README.md) before approving a draft.

## Example

**curl**

```bash
curl "https://dashboard.doneforyou.com/api/external/v1/blog/estimate" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.blogEstimate()
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.get(
    "https://dashboard.doneforyou.com/api/external/v1/blog/estimate",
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
  "quotedAu": 7
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
