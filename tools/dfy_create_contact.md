# dfy_create_contact

`POST /crm/contacts`

Create a new CRM contact or update an existing one matched by email. Useful for adding leads discovered externally, enriching existing contact records, or syncing data from other systems. If a contact with the same email already exists, only the provided fields are updated (others are preserved). Returns the contact record and a 'created' flag indicating whether the record was newly inserted.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `email` (string, required)
- `name` (string, optional)
- `firstName` (string, optional)
- `lastName` (string, optional)
- `phone` (string, optional)
- `company` (string, optional)
- `companyDomain` (string, optional)
- `jobTitle` (string, optional)
- `lifecycleStage` (string, optional)
- `source` (string, optional)
- `tags` (array, optional)
- `notes` (string, optional)

## Response

- HTTP 200 `contact`, `created`
- HTTP 201 `contact`, `created`

## Example

**curl**

```bash
curl -X POST "https://dashboard.doneforyou.com/api/external/v1/crm/contacts" \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"email": "jamie@example.invalid", "firstName": "Jamie", "lastName": "Rivera", "lifecycleStage": "lead", "source": "website", "tags": ["lawn-care"]}'
```

**JavaScript (dfy-ai)**

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })

const result = await dfy.createContact({
  email: 'jamie@example.invalid',
  firstName: 'Jamie',
  lastName: 'Rivera',
  lifecycleStage: 'lead',
  source: 'website',
  tags: ['lawn-care'],
})
console.log(result)
```

**Python**

```python
import os
import requests

response = requests.post(
    "https://dashboard.doneforyou.com/api/external/v1/crm/contacts",
    headers={"Authorization": f"Bearer {os.environ['DFY_API_KEY']}"},
    json={
        "email": "jamie@example.invalid",
        "firstName": "Jamie",
        "lastName": "Rivera",
        "lifecycleStage": "lead",
        "source": "website",
        "tags": [
            "lawn-care"
        ]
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
  "contact": {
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
  },
  "created": true
}
```

Example IDs, links and amounts are illustrative. Call the free estimate for the real price.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
