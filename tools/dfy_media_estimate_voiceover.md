# dfy_media_estimate_voiceover

`POST /media/voiceover/estimate`

Free. How many credits a voiceover of this text takes. Nothing is made or charged.

## Inputs

- `text` (string, required)
- `voice` (string, optional)

## Response

- HTTP 200 `characters`, `credits`, `lines`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/media/voiceover/estimate" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"text": "Welcome to my channel!"}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaEstimateVoiceover({
  text: 'Welcome to my channel!',
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/media/voiceover/estimate",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    json={
        "text": "Welcome to my channel!"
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
  "characters": 22,
  "credits": 1,
  "lines": [
    {
      "action": "media_voiceover_1k_chars",
      "units": 1,
      "creditsEach": 1
    }
  ]
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
