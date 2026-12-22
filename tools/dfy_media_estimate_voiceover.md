# dfy_media_estimate_voiceover

`POST /media/voiceover/estimate`

Free. How many credits a voiceover of this text takes. Nothing is made or charged.

## Inputs

- `text` (string, required)
- `voice` (string, optional)

## Response

- HTTP 200 `characters`, `credits`, `lines`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
