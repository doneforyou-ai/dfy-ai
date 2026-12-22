# dfy_media_rewrite_video_job

`POST /media/video/jobs/{id}/rewrite`

A new script for a draft, with an optional note such as shorter hook. Free. Replaces any on-screen text you set.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- path `id` (required)
- `note` (string, optional)

## Response

- HTTP 200 `id`, `status`, `quotedCredits`, `busy`, `script`, `outputs`, `error`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
