# dfy_media_dub

`POST /media/dub`

Gives your uploaded video a stock-voice voiceover and burned-in captions timed to the voice, with an optional music bed. Its own sound is dropped unless keepOriginalAudio is true.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `uploadId` (string, required)
- `script` (string, required)
- `voice` (string, optional)
- `musicMood` (string, optional)
- `captions` (boolean, optional)
- `captionPosition` (string, optional)
- `font` (string, optional)
- `keepOriginalAudio` (boolean, optional)

## Response

- HTTP 200 `fileId`, `url`, `contentType`, `expiresAt`, `credits`, `seconds`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/media/dub" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"uploadId": "up_44e0", "script": "Three tools every new gardener needs.", "voice": "nPczCjzI2devNBz1zQrb", "captions": true, "captionPosition": "bottom"}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaDub({
  uploadId: 'up_44e0',
  script: 'Three tools every new gardener needs.',
  voice: 'nPczCjzI2devNBz1zQrb',
  captions: true,
  captionPosition: 'bottom',
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/media/dub",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    json={
        "uploadId": "up_44e0",
        "script": "Three tools every new gardener needs.",
        "voice": "nPczCjzI2devNBz1zQrb",
        "captions": True,
        "captionPosition": "bottom"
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
  "fileId": "mf_9e21",
  "url": "https://example.invalid/files/mf_9e21.mp4",
  "contentType": "video/mp4",
  "expiresAt": "2026-12-24T16:00:00Z",
  "credits": 1,
  "seconds": 24
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
