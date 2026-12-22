# dfy_media_get_video_job

`GET /media/video/jobs/{id}`

A video job's status, script, quote and finished files. Poll it while busy is true.

## Inputs

- path `id` (required)

## Response

- HTTP 200 `id`, `status`, `quotedCredits`, `busy`, `script`, `outputs`, `error`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
