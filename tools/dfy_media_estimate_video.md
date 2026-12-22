# dfy_media_estimate_video

`POST /media/video/estimate`

Free. How many credits a video render takes, from length, resolution and ratios, before you write a brief.

## Inputs

- `length` (integer, required)
- `resolution` (string, required)
- `aspectRatios` (array, required)

## Response

- HTTP 200 `credits`, `lines`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
