# dfy_media_music

`POST /media/music`

Makes an instrumental music bed (no vocals) that ends cleanly at the length asked for, and returns a link to the MP3.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `mood` (string, required)
- `seconds` (integer, required)

## Response

- HTTP 200 `fileId`, `url`, `contentType`, `expiresAt`, `credits`, `seconds`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
