# dfy_media_file

`GET /media/files/{fileId}`

A fresh link (good for an hour) to a voiceover, music bed or dub this account made.

## Inputs

- path `fileId` (required)

## Response

- HTTP 200 `fileId`, `url`, `expiresAt`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
