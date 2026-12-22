# dfy_media_create_video_job

`POST /media/video/jobs`

Prepare a video script and shot list from a text brief.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `brief` (object, required)
- `length` (integer, required)
- `resolution` (string, required)
- `aspectRatios` (array, required)
- `audio` (string, optional)
- `voiceId` (string, optional)
- `musicMood` (string, optional)
- `brand` (object, optional)

## Response

- HTTP 200 `id`, `status`, `quotedCredits`, `busy`, `script`, `outputs`, `error`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
