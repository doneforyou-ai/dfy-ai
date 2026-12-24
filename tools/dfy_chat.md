# dfy_chat

`POST /chat`

Ask a question about activity in your account.

## Inputs

- `message` (string, required)
- `recentMessages` (array, optional)
- `context` (string, optional)

## Response

- HTTP 200 `response`, `intentType`, `requestMode`, `handoffCards`, `dataSourcesQueried`, `platformContext`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/chat" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"message": "How many contacts did I add this week?"}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.chat({
  message: 'How many contacts did I add this week?',
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/chat",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    json={
        "message": "How many contacts did I add this week?"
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
  "response": "You added 12 contacts this week, 9 of them from your website form.",
  "intentType": "question",
  "requestMode": "answer",
  "handoffCards": [],
  "dataSourcesQueried": [
    "crm"
  ],
  "platformContext": null
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
