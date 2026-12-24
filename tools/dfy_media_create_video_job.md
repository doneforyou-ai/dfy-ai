# dfy_media_create_video_job

`POST /media/video/jobs`

Prepare a video script and shot list from a text brief.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `brief` (object, required)
- `length` (integer, required)
- `resolution` (string, required)
- `aspectRatios` (array, required)
- `audio` (string, optional)
- `voiceId` (string, optional)
- `musicMood` (string, optional)
- `brand` (object, optional)

## Response

- HTTP 200 `id`, `status`, `quotedCredits`, `busy`, `script`, `outputs`, `error`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/media/video/jobs" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"brief": {"name": "Green Street Lawn Care", "one_liner": "Weekly mowing for busy families", "promise": "A neat yard without giving up your Saturday", "cta": "Book your first cut"}, "length": 15, "resolution": "1080p", "aspectRatios": ["9:16"], "audio": "voice_and_music", "voiceId": "nPczCjzI2devNBz1zQrb", "musicMood": "Upbeat and bright: light percussion and plucked guitar"}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaCreateVideoJob({
  brief: {
    name: 'Green Street Lawn Care',
    one_liner: 'Weekly mowing for busy families',
    promise: 'A neat yard without giving up your Saturday',
    cta: 'Book your first cut',
  },
  length: 15,
  resolution: '1080p',
  aspectRatios: ['9:16'],
  audio: 'voice_and_music',
  voiceId: 'nPczCjzI2devNBz1zQrb',
  musicMood: 'Upbeat and bright: light percussion and plucked guitar',
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/media/video/jobs",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    json={
        "brief": {
            "name": "Green Street Lawn Care",
            "one_liner": "Weekly mowing for busy families",
            "promise": "A neat yard without giving up your Saturday",
            "cta": "Book your first cut"
        },
        "length": 15,
        "resolution": "1080p",
        "aspectRatios": [
            "9:16"
        ],
        "audio": "voice_and_music",
        "voiceId": "nPczCjzI2devNBz1zQrb",
        "musicMood": "Upbeat and bright: light percussion and plucked guitar"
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
