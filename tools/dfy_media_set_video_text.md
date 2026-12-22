# dfy_media_set_video_text

`POST /media/video/jobs/{id}/text`

Sets a draft's on-screen words: one super per script entry (null keeps it, empty string clears it) and the end card's lines and small line. The AI disclosure always stays on the end card. Free.

Requires write permission. Confirm intent and any spending before you proceed.

## Inputs

- path `id` (required)
- `supers` (array, optional)
- `endCard` (object, optional)

## Response

- HTTP 200 `id`, `status`, `quotedCredits`, `busy`, `script`, `outputs`, `error`

See [authentication](../auth.md), [the schema](../openapi.json) and [error recovery](../errors.md).
