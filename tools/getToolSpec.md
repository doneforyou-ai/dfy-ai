# getToolSpec

`GET /tool-spec`

Machine-readable list of every tool (no key needed)

## Response

- HTTP 200 OK

## Example

**curl**

```bash
curl "https://dashboard.doneforyou.com/api/external/v1/tool-spec"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.getToolSpec()
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.get(
    "https://dashboard.doneforyou.com/api/external/v1/tool-spec",
    allow_redirects=False,
    timeout=90,
)
response.raise_for_status()
print(response.json())
```

**Response** `200`

```json
{
  "name": "DFY AI",
  "version": "1.0.0",
  "base_url": "https://dashboard.doneforyou.com/api/external/v1",
  "media_tools": [
    {
      "name": "dfy_media_estimate_voiceover",
      "method": "POST",
      "endpoint": "/media/voiceover/estimate"
    }
  ]
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
