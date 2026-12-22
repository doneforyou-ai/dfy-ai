# dfy_revoke_webhook

`DELETE /webhooks/{id}`

Stop event delivery to a registered webhook.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- path `id` (required)

## Response

- HTTP 200 `id`, `revoked`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
