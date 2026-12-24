# dfy_media_file

`GET /media/files/{fileId}`

A fresh link (good for an hour) to a voiceover, music bed or dub this account made.

## Inputs

- path `fileId` (required)

## Response

- HTTP 200 `fileId`, `url`, `expiresAt`

## Example

**curl**

```bash
curl "https://dashboard.doneforyou.com/api/external/v1/media/files/mf_2a9c" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaFile({
  fileId: 'mf_2a9c',
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.get(
    "https://dashboard.doneforyou.com/api/external/v1/media/files/mf_2a9c",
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
  "fileId": "mf_2a9c",
  "url": "https://example.invalid/files/mf_2a9c.mp3",
  "expiresAt": "2026-12-24T16:00:00Z"
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
