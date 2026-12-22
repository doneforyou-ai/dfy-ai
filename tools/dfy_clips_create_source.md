# dfy_clips_create_source

`POST /clips/sources`

Reserve an upload link for a video to clip. Free: nothing is queued, held or charged. Keep uploadUrl secret. Use a tus client within four hours. A lost response can leave a reservation open. Do not retry automatically. Batches can't be started over the API yet.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `title` (string, required)
- `sizeBytes` (integer, required)
- `sourceSeconds` (integer, required)

## Response

- HTTP 201 `project`, `uploadUrl`, `sourceSeconds`

Send only the video to the upload link, without DFY AI credentials. A second request reserves another upload.

Run `node clips.mjs` for the four reads. See the [clips examples and optional reservation](../examples/clips.md). Batch creation is unavailable.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
