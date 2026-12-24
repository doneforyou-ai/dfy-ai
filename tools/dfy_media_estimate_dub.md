# dfy_media_estimate_dub

`POST /media/dub/estimate`

Free. How many credits it takes to voice and caption an upload with this script. Refuses a script too long for the video.

## Inputs

- `uploadId` (string, required)
- `script` (string, required)
- `musicMood` (string, optional)

## Response

- HTTP 200 `seconds`, `characters`, `credits`, `lines`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/media/dub/estimate" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"uploadId": "up_44e0", "script": "Three tools every new gardener needs."}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaEstimateDub({
  uploadId: 'up_44e0',
  script: 'Three tools every new gardener needs.',
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/media/dub/estimate",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    json={
        "uploadId": "up_44e0",
        "script": "Three tools every new gardener needs."
    },
    allow_redirects=False,
    timeout=90,
)
response.raise_for_status()
print(response.json())
```

**Response** `200`

```json
{
  "seconds": 24,
  "characters": 37,
  "credits": 1,
  "lines": [
    {
      "action": "media_dub_30s",
      "units": 1,
      "creditsEach": 1
    }
  ]
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
