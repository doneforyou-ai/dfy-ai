# dfy_list_webhooks

`GET /webhooks`

List all registered webhook endpoints for this organization, including their subscribed event types and active status. The signing secret is never returned; only the first 12 characters (secretPrefix) are shown for identification.

## Response

- HTTP 200 `webhooks`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
