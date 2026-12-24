# dfy_media_download_video

`GET /media/video/jobs/{id}/download/{ratio}`

A 15-minute link to one finished ratio of a rendered job.

## Inputs

- path `id` (required)
- path `ratio` (required)

## Response

- HTTP 200 `url`, `expiresInSeconds`

## Example

**curl**

```bash
curl "https://dashboard.doneforyou.com/api/external/v1/media/video/jobs/vj_8f2c1a/download/9x16" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.mediaDownloadVideo({
  id: 'vj_8f2c1a',
  ratio: '9x16',
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.get(
    "https://dashboard.doneforyou.com/api/external/v1/media/video/jobs/vj_8f2c1a/download/9x16",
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
  "url": "https://example.invalid/files/vj_8f2c1a-9x16.mp4",
  "expiresInSeconds": 3600
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
