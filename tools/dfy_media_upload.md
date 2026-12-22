# dfy_media_upload

`POST /media/uploads`

Stores your own finished MP4 (up to 60 seconds) for a dub. Send the file itself as the body with Content-Type: video/mp4. Free. Read-only keys cannot upload.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `file` (required in the SDK). Send raw MP4 bytes with `Content-Type: video/mp4`.

## Response

- HTTP 200 `uploadId`, `seconds`, `width`, `height`, `hasAudio`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
