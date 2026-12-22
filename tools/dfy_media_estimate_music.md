# dfy_media_estimate_music

`POST /media/music/estimate`

Free. How many credits a music bed of this length takes.

## Inputs

- `mood` (string, required)
- `seconds` (integer, required)

## Response

- HTTP 200 `seconds`, `credits`, `lines`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
