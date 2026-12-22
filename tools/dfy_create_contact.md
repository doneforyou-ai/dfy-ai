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

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
