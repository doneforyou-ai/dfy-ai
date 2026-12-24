# dfy_media_estimate_music

`POST /media/music/estimate`

Free. How many credits a music bed of this length takes.

## Inputs

- `mood` (string, required)
- `seconds` (integer, required)

## Response

- HTTP 200 `seconds`, `credits`, `lines`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/media/music/estimate" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"mood": "Upbeat and bright: light percussion and plucked guitar", "seconds": 30}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaEstimateMusic({
  mood: 'Upbeat and bright: light percussion and plucked guitar',
  seconds: 30,
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/media/music/estimate",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    json={
        "mood": "Upbeat and bright: light percussion and plucked guitar",
        "seconds": 30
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
  "seconds": 30,
  "credits": 1,
  "lines": [
    {
      "action": "media_music_30s",
      "units": 1,
      "creditsEach": 1
    }
  ]
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
