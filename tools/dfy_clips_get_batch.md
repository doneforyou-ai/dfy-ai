# dfy_clips_get_batch

`GET /clips/batches/{id}`

One batch and where it stands: running, completed, failed or cancelled. Batches can't be started over the API yet.

## Inputs

- path `id` (required)

## Response

- HTTP 200 `batch`

Run `node clips.mjs` for the four reads. See the [clips examples and optional reservation](../examples/clips.md). Batch creation is unavailable.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
