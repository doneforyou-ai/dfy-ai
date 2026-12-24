# dfy_get_content

`GET /content`

Retrieve recent articles and completed posts for your account.

## Inputs

- query `type` (optional)
- query `limit` (optional)

## Response

- HTTP 200 `content`

## Example

**curl**

```bash
curl "https://dashboard.doneforyou.com/api/external/v1/content?type=article&limit=5" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.getContent({
  type: 'article',
  limit: 5,
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.get(
    "https://dashboard.doneforyou.com/api/external/v1/content?type=article&limit=5",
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
  "content": [
    {
      "id": "ar_903",
      "type": "article",
      "title": "How often should you mow in summer?",
      "keyword": "summer mowing",
      "summary": "A simple weekly schedule for cool and warm season grass.",
      "sourceWorkflow": "blog",
      "url": "https://example.invalid/blog/summer-mowing",
      "imageUrl": "https://example.invalid/images/summer-mowing.jpg",
      "publishedAt": "2026-12-18T14:00:00Z",
      "createdAt": "2026-12-17T10:00:00Z"
    }
  ]
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
