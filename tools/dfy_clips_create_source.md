# dfy_clips_create_source

`POST /clips/sources`

Reserve an upload link for a video to clip. Free: nothing is queued, held or charged. Keep uploadUrl secret. Use a tus client within four hours. A lost response can leave a reservation open. Do not retry automatically. Batches can't be started over the API yet.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `title` (string, required)
- `sizeBytes` (integer, required)
- `sourceSeconds` (integer, required)

## Response

- HTTP 201 `project`, `uploadUrl`, `sourceSeconds`

Send only the video to the upload link, without DFY AI credentials. A second request reserves another upload.

Run `node clips.mjs` for the four reads. See the [clips examples and optional reservation](../examples/clips.md). Starting a clip batch is not available through the API yet. You can reserve an upload, estimate and follow a batch.

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/clips/sources" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title": "Spring workshop recording", "sizeBytes": 734003200, "sourceSeconds": 2700}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.clipsCreateSource({
  title: 'Spring workshop recording',
  sizeBytes: 734003200,
  sourceSeconds: 2700,
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/clips/sources",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    json={
        "title": "Spring workshop recording",
        "sizeBytes": 734003200,
        "sourceSeconds": 2700
    },
    allow_redirects=False,
    timeout=90,
)
response.raise_for_status()
print(response.json())
```

**Response** `201`

```json
{
  "project": {
    "id": "cp_4e1d",
    "title": "Spring workshop recording"
  },
  "uploadUrl": "https://example.invalid/upload/cp_4e1d",
  "sourceSeconds": 2700
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
