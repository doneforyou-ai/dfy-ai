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

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
