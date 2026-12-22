# dfy_media_render_video_job

`POST /media/video/jobs/{id}/render`

Holds the quoted credits (within this key's monthly cap) and starts the render. Credits are charged when it finishes and come back if it fails.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- path `id` (required)

## Response

- HTTP 200 `id`, `status`, `quotedCredits`, `busy`, `script`, `outputs`, `error`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
