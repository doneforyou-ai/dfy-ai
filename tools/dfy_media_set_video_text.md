# dfy_media_set_video_text

`POST /media/video/jobs/{id}/text`

Sets a draft's on-screen words: one super per script entry (null keeps it, empty string clears it) and the end card's lines and small line. The AI disclosure always stays on the end card. Free.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- path `id` (required)
- `supers` (array, optional)
- `endCard` (object, optional)

## Response

- HTTP 200 `id`, `status`, `quotedCredits`, `busy`, `script`, `outputs`, `error`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/media/video/jobs/vj_8f2c1a/text" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"supers": ["Ready for summer", "Weekly mowing", "Book today"], "endCard": {"lines": ["Green Street Lawn Care"], "small": "Serving the north side"}}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaSetVideoText({
  id: 'vj_8f2c1a',
  supers: ['Ready for summer', 'Weekly mowing', 'Book today'],
  endCard: {
    lines: ['Green Street Lawn Care'],
    small: 'Serving the north side',
  },
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/media/video/jobs/vj_8f2c1a/text",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    json={
        "supers": [
            "Ready for summer",
            "Weekly mowing",
            "Book today"
        ],
        "endCard": {
            "lines": [
                "Green Street Lawn Care"
            ],
            "small": "Serving the north side"
        }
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
