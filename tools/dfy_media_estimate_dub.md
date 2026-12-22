# dfy_media_estimate_dub

`POST /media/dub/estimate`

Free. How many credits it takes to voice and caption an upload with this script. Refuses a script too long for the video.

## Inputs

- `uploadId` (string, required)
- `script` (string, required)
- `musicMood` (string, optional)

## Response

- HTTP 200 `seconds`, `characters`, `credits`, `lines`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
