# dfy_media_voiceover

`POST /media/voiceover`

Reads the text in a stock voice and returns a link to the MP3. Takes credits (see the estimate), within this key's monthly cap.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `text` (string, required)
- `voice` (string, optional)

## Response

- HTTP 200 `fileId`, `url`, `contentType`, `expiresAt`, `credits`, `characters`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
