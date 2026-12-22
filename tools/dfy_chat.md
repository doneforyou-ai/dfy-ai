# dfy_chat

`POST /chat`

Ask a question about activity in your account.

## Inputs

- `message` (string, required)
- `recentMessages` (array, optional)
- `context` (string, optional)

## Response

- HTTP 200 `response`, `intentType`, `requestMode`, `handoffCards`, `dataSourcesQueried`, `platformContext`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
