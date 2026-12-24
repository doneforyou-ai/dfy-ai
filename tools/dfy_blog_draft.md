# dfy_blog_draft

`POST /blog/drafts`

Return a structured review draft using supplied evidence. Requires writable blog scope. Never publishes.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `requestId` (string, required)
- `quotedAu` (integer, required)
- `topic` (string, required)
- `audience` (string, required)
- `voice` (string, required)
- `evidence` (array, required)

## Response

- HTTP 200 `jobId`, `requestId`, `creditsUsed`, `title`, `metaDescription`, `sections`, `published`, `reviewRequired`, `reviewNotes`, `wordCount`, `structureScore`

## Result

Check that `published` is false. Inspect each section against the numbered source notes. If the request times out, keep the original input and request ID. Resolve billing uncertainty before retrying.

Run `node blog.mjs` from the export root. Review the [example and confirmation steps](../README.md) before approving a draft.

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/blog/drafts" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"requestId": "workshop-draft-0001", "quotedAu": 7, "topic": "Organizing a workshop", "audience": "Makers", "voice": "Practical and friendly", "evidence": ["Group tools by use.", "Label each shelf.", "Return tools after each project."]}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const quote = await dfy.blogEstimate()
// Show quote.quotedAu to the person paying and get a yes first.
const result = await dfy.blogDraft({
  requestId: 'workshop-draft-0001',
  quotedAu: quote.quotedAu,
  topic: 'Organizing a workshop',
  audience: 'Makers',
  voice: 'Practical and friendly',
  evidence: [
    'Group tools by use.',
    'Label each shelf.',
    'Return tools after each project.',
  ],
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/blog/drafts",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    json={
        "requestId": "workshop-draft-0001",
        "quotedAu": 7,
        "topic": "Organizing a workshop",
        "audience": "Makers",
        "voice": "Practical and friendly",
        "evidence": [
            "Group tools by use.",
            "Label each shelf.",
            "Return tools after each project."
        ]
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
  "jobId": 42,
  "requestId": "workshop-draft-0001",
  "creditsUsed": 7,
  "title": "Organize Your Workshop in an Afternoon",
  "metaDescription": "Three simple habits that keep a home workshop tidy.",
  "sections": [
    {
      "heading": "Group tools by job",
      "body": "Keep the tools you use together in one place.",
      "evidenceIds": [
        1
      ]
    },
    {
      "heading": "Label every shelf",
      "body": "A label tells everyone where things go back.",
      "evidenceIds": [
        2,
        3
      ]
    }
  ],
  "published": false,
  "reviewRequired": true,
  "reviewNotes": [
    "Check each section against your notes."
  ],
  "wordCount": 640,
  "structureScore": 82
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
