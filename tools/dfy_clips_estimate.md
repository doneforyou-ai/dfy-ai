# dfy_clips_estimate

`GET /clips/estimate`

Estimate a clip batch without starting it. An unset component leaves totalAu null.

## Inputs

- query `sourceSeconds` (required)
- query `clips` (required)

## Response

- HTTP 200 `sourceHours`, `clips`, `totalAu`, `clipPriceSet`, `sourcePriceSet`, `sourceSeconds`, `auPerSourceHour`, `auPerClip`, `sourceAu`, `clipsAu`

Run `node clips.mjs` for the four reads. See the [clips examples and optional reservation](../examples/clips.md). Starting a clip batch is not available through the API yet. You can reserve an upload, estimate and follow a batch.

## Example

**curl**

```bash
curl "https://dashboard.doneforyou.com/api/external/v1/clips/estimate?sourceSeconds=180&clips=2" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.clipsEstimate({
  sourceSeconds: 180,
  clips: 2,
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.get(
    "https://dashboard.doneforyou.com/api/external/v1/clips/estimate?sourceSeconds=180&clips=2",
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
  "sourceHours": 1,
  "clips": 2,
  "totalAu": 9,
  "clipPriceSet": true,
  "sourcePriceSet": true,
  "sourceSeconds": 180,
  "auPerSourceHour": 5,
  "auPerClip": 2,
  "sourceAu": 5,
  "clipsAu": 4
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
