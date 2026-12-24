# dfy_clips_get_batch

`GET /clips/batches/{id}`

One batch and where it stands: running, completed, failed or cancelled. Batches can't be started over the API yet.

## Inputs

- path `id` (required)

## Response

- HTTP 200 `batch`

Run `node clips.mjs` for the four reads. See the [clips examples and optional reservation](../examples/clips.md). Starting a clip batch is not available through the API yet. You can reserve an upload, estimate and follow a batch.

## Example

**curl**

```bash
curl "https://dashboard.doneforyou.com/api/external/v1/clips/batches/cb_19a0" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.clipsGetBatch({
  id: 'cb_19a0',
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.get(
    "https://dashboard.doneforyou.com/api/external/v1/clips/batches/cb_19a0",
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
  "batch": {
    "id": "cb_19a0",
    "projectId": "cp_4e1d",
    "status": "completed",
    "sourceSeconds": 2700,
    "sourceHours": 1,
    "clipsRequested": 2,
    "auPerSourceHour": 5,
    "auPerClip": 2,
    "quotedAu": 9,
    "clipsRendered": 2,
    "settledAu": 9,
    "errorCode": null,
    "createdAt": "2026-12-22T14:00:00Z",
    "finishedAt": "2026-12-22T14:21:00Z"
  }
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
