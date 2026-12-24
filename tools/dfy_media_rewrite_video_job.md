# dfy_media_rewrite_video_job

`POST /media/video/jobs/{id}/rewrite`

A new script for a draft, with an optional note such as shorter hook. Free. Replaces any on-screen text you set.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- path `id` (required)
- `note` (string, optional)

## Response

- HTTP 200 `id`, `status`, `quotedCredits`, `busy`, `script`, `outputs`, `error`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/media/video/jobs/vj_8f2c1a/rewrite" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"note": "Shorter hook"}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaRewriteVideoJob({
  id: 'vj_8f2c1a',
  note: 'Shorter hook',
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/media/video/jobs/vj_8f2c1a/rewrite",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    json={
        "note": "Shorter hook"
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
  "id": "vj_8f2c1a",
  "status": "draft",
  "quotedCredits": null,
  "busy": false,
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
