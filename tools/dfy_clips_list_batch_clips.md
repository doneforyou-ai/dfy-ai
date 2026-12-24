# dfy_clips_list_batch_clips

`GET /clips/batches/{id}/clips`

The clips a batch cut: whether each is ready, and where a ready one sits in the source video. Batches can't be started over the API yet.

## Inputs

- path `id` (required)

## Response

- HTTP 200 `batchId`, `status`, `clips`

Run `node clips.mjs` for the four reads. See the [clips examples and optional reservation](../examples/clips.md). Starting a clip batch is not available through the API yet. You can reserve an upload, estimate and follow a batch.

## Example

**curl**

```bash
curl "https://dashboard.doneforyou.com/api/external/v1/clips/batches/cb_19a0/clips" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.clipsListBatchClips({
  id: 'cb_19a0',
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.get(
    "https://dashboard.doneforyou.com/api/external/v1/clips/batches/cb_19a0/clips",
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
  "batchId": "cb_19a0",
  "status": "completed",
  "clips": [
    {
      "id": "cl_01",
      "status": "ready",
      "startSeconds": 312.4,
      "endSeconds": 361.0,
      "headline": "The one tool to buy first",
      "rationale": "A clear, quotable answer with a strong open.",
      "decision": "approved",
      "flag": null
    }
  ]
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
