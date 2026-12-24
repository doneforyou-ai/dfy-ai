# dfy_get_analytics

`GET /analytics`

Get a business analytics overview: AU credit balance, published article and social post counts, active workflow count, and workflow runs in the last 30 days.

## Response

- HTTP 200 `credits`, `content`, `workflows`, `leads`

## Example

**curl**

```bash
curl "https://dashboard.doneforyou.com/api/external/v1/analytics" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.getAnalytics()
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.get(
    "https://dashboard.doneforyou.com/api/external/v1/analytics",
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
  "credits": {
    "currentBalance": 92,
    "monthlyAllocated": 100,
    "monthlyUsed": 8
  },
  "content": {
    "publishedArticles": 14,
    "publishedSocialPosts": 40
  },
  "workflows": {
    "activeCount": 3,
    "runsLast30Days": 61
  },
  "leads": {
    "totalContacts": 238
  }
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
