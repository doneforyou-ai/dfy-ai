# dfy_media_upload

`POST /media/uploads`

Stores your own finished MP4 (up to 60 seconds) for a dub. Send the file itself as the body with Content-Type: video/mp4. Free. Read-only keys cannot upload.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `file` (required in the SDK). Send raw MP4 bytes with `Content-Type: video/mp4`.

## Response

- HTTP 200 `uploadId`, `seconds`, `width`, `height`, `hasAudio`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/media/uploads" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: video/mp4" \
  --data-binary @clip.mp4
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'
import { readFile } from 'node:fs/promises'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaUpload({ file: await readFile('clip.mp4') })
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/media/uploads",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}", "Content-Type": "video/mp4"},
    data=open("clip.mp4", "rb"),
    allow_redirects=False,
    timeout=90,
)
response.raise_for_status()
print(response.json())
```

**Response** `200`

```json
{
  "uploadId": "up_44e0",
  "seconds": 24,
  "width": 1080,
  "height": 1920,
  "hasAudio": true
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
