# dfy_create_webhook

`POST /webhooks`

Register a destination for approved events. Blog completion requires a separately approved destination. Verify the signature on every delivery.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `url` (string, required)
- `events` (array, required)
- `auThreshold` (integer, optional)

## Response

- HTTP 201 `webhook`, `signingSecret`, `message`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
