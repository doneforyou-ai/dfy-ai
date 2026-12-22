# dfy_media_cancel_video_job

`POST /media/video/jobs/{id}/cancel`

Cancels a job before its render starts. Held credits come back.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- path `id` (required)

## Response

- HTTP 200 `id`, `status`, `quotedCredits`, `busy`, `script`, `outputs`, `error`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
