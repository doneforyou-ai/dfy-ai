# dfy_blog_draft

`POST /blog/drafts`

Return a structured review draft using supplied evidence. Requires writable blog scope. Never publishes.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- `requestId` (string, required)
- `quotedAu` (integer, required)
- `topic` (string, required)
- `audience` (string, required)
- `voice` (string, required)
- `evidence` (array, required)

## Response

- HTTP 200 `jobId`, `requestId`, `creditsUsed`, `title`, `metaDescription`, `sections`, `published`, `reviewRequired`, `reviewNotes`, `wordCount`, `structureScore`

## Result

Check that `published` is false. Inspect each section against the numbered source notes. If the request times out, keep the original input and request ID. Resolve billing uncertainty before retrying.

Run `node blog.mjs` from the export root. Review the [example and confirmation steps](../README.md) before approving a draft.

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
