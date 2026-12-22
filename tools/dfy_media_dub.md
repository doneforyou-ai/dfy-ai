# dfy_media_dub

`POST /media/dub`

Gives your uploaded video a stock-voice voiceover and burned-in captions timed to the voice, with an optional music bed. Its own sound is dropped unless keepOriginalAudio is true.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `uploadId` (string, required)
- `script` (string, required)
- `voice` (string, optional)
- `musicMood` (string, optional)
- `captions` (boolean, optional)
- `captionPosition` (string, optional)
- `font` (string, optional)
- `keepOriginalAudio` (boolean, optional)

## Response

- HTTP 200 `fileId`, `url`, `contentType`, `expiresAt`, `credits`, `seconds`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
