# dfy_media_voiceover

`POST /media/voiceover`

Reads the text in a stock voice and returns a link to the MP3. Takes credits (see the estimate), within this key's monthly cap.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `text` (string, required)
- `voice` (string, optional)

## Response

- HTTP 200 `fileId`, `url`, `contentType`, `expiresAt`, `credits`, `characters`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/media/voiceover" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"text": "Welcome to my channel!", "voice": "nPczCjzI2devNBz1zQrb"}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaVoiceover({
  text: 'Welcome to my channel!',
  voice: 'nPczCjzI2devNBz1zQrb',
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/media/voiceover",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    json={
        "text": "Welcome to my channel!",
        "voice": "nPczCjzI2devNBz1zQrb"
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
  "fileId": "mf_2a9c",
  "url": "https://example.invalid/files/mf_2a9c.mp3",
  "contentType": "audio/mpeg",
  "expiresAt": "2026-12-24T16:00:00Z",
  "credits": 1,
  "characters": 22
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
