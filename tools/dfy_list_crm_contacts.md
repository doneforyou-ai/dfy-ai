# dfy_list_crm_contacts

`GET /crm/contacts`

List or search CRM contacts (leads) for this organization. Returns paginated contact records with name, email, company, lifecycle stage, tags, and last activity date. Use to look up leads, check pipeline status, or find a specific contact.

## Inputs

- query `search` (optional)
- query `stage` (optional)
- query `limit` (optional)
- query `offset` (optional)

## Response

- HTTP 200 `contacts`, `total`, `limit`, `offset`

## Example

**curl**

```bash
curl "https://dashboard.doneforyou.com/api/external/v1/crm/contacts?search=rivera&limit=10" \
  -H "Authorization: Bearer $DFY_API_KEY"
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.listCrmContacts({
  search: 'rivera',
  limit: 10,
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.get(
    "https://dashboard.doneforyou.com/api/external/v1/crm/contacts?search=rivera&limit=10",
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
  "contacts": [
    {
      "id": "ct_51b9",
      "firstName": "Jamie",
      "lastName": "Rivera",
      "email": "jamie@example.invalid",
      "phone": "+1 555 0100",
      "jobTitle": "Owner",
      "companyDomain": "example.invalid",
      "lifecycleStage": "lead",
      "source": "website",
      "lastActivityAt": "2026-12-20T15:04:00Z",
      "createdAt": "2026-12-20T15:04:00Z",
      "tags": [
        "lawn-care"
      ]
    }
  ],
  "total": 1,
  "limit": 10,
  "offset": 0
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
