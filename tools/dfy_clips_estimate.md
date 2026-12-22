# dfy_clips_estimate

`GET /clips/estimate`

Estimate a clip batch without starting it. An unset component leaves totalAu null.

## Inputs

- query `sourceSeconds` (required)
- query `clips` (required)

## Response

- HTTP 200 `sourceHours`, `clips`, `totalAu`, `clipPriceSet`, `sourcePriceSet`, `sourceSeconds`, `auPerSourceHour`, `auPerClip`, `sourceAu`, `clipsAu`

Run `node clips.mjs` for the four reads. See the [clips examples and optional reservation](../examples/clips.md). Batch creation is unavailable.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
