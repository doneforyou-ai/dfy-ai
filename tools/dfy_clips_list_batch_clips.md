# dfy_clips_list_batch_clips

`GET /clips/batches/{id}/clips`

The clips a batch cut: whether each is ready, and where a ready one sits in the source video. Batches can't be started over the API yet.

## Inputs

- path `id` (required)

## Response

- HTTP 200 `batchId`, `status`, `clips`

Run `node clips.mjs` for the four reads. See the [clips examples and optional reservation](../examples/clips.md). Batch creation is unavailable.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
