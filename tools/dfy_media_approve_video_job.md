# dfy_media_approve_video_job

`POST /media/video/jobs/{id}/approve`

Approves the script and returns the quote in quotedCredits. Free: nothing is held until render.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- path `id` (required)

## Response

- HTTP 200 `id`, `status`, `quotedCredits`, `busy`, `script`, `outputs`, `error`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
