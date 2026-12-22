# dfy_media_download_video

`GET /media/video/jobs/{id}/download/{ratio}`

A 15-minute link to one finished ratio of a rendered job.

## Inputs

- path `id` (required)
- path `ratio` (required)

## Response

- HTTP 200 `url`, `expiresInSeconds`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
