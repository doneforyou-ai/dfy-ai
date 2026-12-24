# dfy_media_estimate_video

`POST /media/video/estimate`

Free. How many credits a video render takes, from length, resolution and ratios, before you write a brief.

## Inputs

- `length` (integer, required)
- `resolution` (string, required)
- `aspectRatios` (array, required)

## Response

- HTTP 200 `credits`, `lines`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/media/video/estimate" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"length": 15, "resolution": "1080p", "aspectRatios": ["9:16", "16:9"]}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaEstimateVideo({
  length: 15,
  resolution: '1080p',
  aspectRatios: ['9:16', '16:9'],
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/media/video/estimate",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    json={
        "length": 15,
        "resolution": "1080p",
        "aspectRatios": [
            "9:16",
            "16:9"
        ]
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
  "credits": 30,
  "note": "Drafting and approving a script are free. Each aspect ratio is its own render."
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
