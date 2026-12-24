# dfy_media_music

`POST /media/music`

Makes an instrumental music bed (no vocals) that ends cleanly at the length asked for, and returns a link to the MP3.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `mood` (string, required)
- `seconds` (integer, required)

## Response

- HTTP 200 `fileId`, `url`, `contentType`, `expiresAt`, `credits`, `seconds`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/media/music" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"mood": "Upbeat and bright: light percussion and plucked guitar", "seconds": 30}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaMusic({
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
    "https://dashboard.doneforyou.com/api/external/v1/media/music",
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
  "fileId": "mf_7b10",
  "url": "https://example.invalid/files/mf_7b10.mp3",
  "contentType": "audio/mpeg",
  "expiresAt": "2026-12-24T16:00:00Z",
  "credits": 1,
  "seconds": 30
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
