# dfy_media_catalog

`GET /media`

List media capabilities and the remaining allowance.

## Response

- HTTP 200 `voices`, `credits`, `spendCap`

## Example

**curl**

```bash
curl "https://dashboard.doneforyou.com/api/external/v1/media" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaCatalog()
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.get(
    "https://dashboard.doneforyou.com/api/external/v1/media",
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
  "voices": [
    {
      "id": "nPczCjzI2devNBz1zQrb",
      "name": "Brian",
      "description": "Deep, warm, American"
    },
    {
      "id": "21m00Tcm4TlvDq8ikWAM",
      "name": "Rachel",
      "description": "Calm, clear, American"
    }
  ],
  "musicMoodExamples": [
    "Upbeat and bright: light percussion and plucked guitar, friendly and modern."
  ],
  "fonts": [
    "sans",
    "serif",
    "mono"
  ],
  "limits": {
    "voiceoverMaxCharacters": 5000,
    "musicSeconds": [
      10,
      120
    ],
    "dubMaxSeconds": 60,
    "uploadMaxBytes": 104857600
  },
  "credits": {
    "voiceoverPer1000Characters": 1,
    "musicPer30Seconds": 1,
    "dubPer30SecondsOfVideo": 1
  },
  "spendCap": {
    "capCredits": 50,
    "spentCredits": 0,
    "remainingCredits": 50,
    "monthStart": "2026-12-01T00:00:00.000Z"
  }
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
