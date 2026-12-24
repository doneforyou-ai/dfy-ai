# dfy_media_render_video_job

`POST /media/video/jobs/{id}/render`

Holds the quoted credits (within this key's monthly cap) and starts the render. Credits are charged when it finishes and come back if it fails.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- path `id` (required)

## Response

- HTTP 200 `id`, `status`, `quotedCredits`, `busy`, `script`, `outputs`, `error`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/media/video/jobs/vj_8f2c1a/render" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaRenderVideoJob({
  id: 'vj_8f2c1a',
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/media/video/jobs/vj_8f2c1a/render",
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
  "id": "vj_8f2c1a",
  "status": "rendering",
  "quotedCredits": 15,
  "busy": true,
  "script": [
    {
      "shot": 1,
      "seconds": 5,
      "voiceover": "Your backyard, ready for summer.",
      "onScreen": "Ready for summer"
    },
    {
      "shot": 2,
      "seconds": 6,
      "voiceover": "We mow, edge and haul it away every week.",
      "onScreen": "Weekly mowing"
    },
    {
      "shot": 3,
      "seconds": 4,
      "voiceover": "Book your first cut today.",
      "onScreen": "Book today"
    }
  ],
  "outputs": [],
  "error": null
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
