# DFY AI client library

A small, dependency-free client for the DFY AI API, generated from [the schema](../openapi.json). Every operation in the [reference](../credits.md) is one method.

## Install

```bash
npm install dfy-ai
```

Then import it with `import { DfyAi, DfyAiError } from 'dfy-ai'`. It has no dependencies. You can also copy this folder into your project and import `./sdk/index.mjs`, as the sample below does.

## Use it

Run it on a server with Node 20 or newer. Use the exact trusted HTTPS origin issued with your key. Never accept an origin or a fetch implementation from a caller. Read the key from your secret manager. Never put it in browser code, source or logs.

```js
import { DfyAi, DfyAiError } from './sdk/index.mjs'

const dfy = new DfyAi({ origin: process.env.DFY_TEST_ORIGIN, apiKey: process.env.DFY_BLOG_KEY })

try {
  const quote = await dfy.blogEstimate()
  if (!Number.isSafeInteger(quote.quotedAu) || quote.quotedAu <= 0) throw Error('No valid quote.')
  console.log('Quoted', quote.quotedAu)
} catch (error) {
  if (error instanceof DfyAiError) console.error(error.code, error.status)
  else throw error
}
```

This sample stops after the estimate. Run [blog.mjs](../blog.mjs) to review the brief and approve a single draft interactively. Treat API output, upload links and webhook secrets as private. Never forward your API key to a returned link.

Inputs are one object: path values, query values and body fields together. Results are the parsed JSON response. Type definitions are in `index.d.mts`.

## Errors and retries

A failed call throws `DfyAiError` with `status`, `code` and, when rate limited, `retryAfterSeconds`. The client never retries on its own. On `NETWORK`, `INVALID_RESPONSE` or an uncertain outcome, stop. Reconcile the original operation before any retry. Retain the original key reference, input and request ID for operations that support replay. Do not repeat an upload reservation automatically. Error messages omit server text. A missing or invalid reset window leaves `retryAfterSeconds` undefined. See [errors](../errors.md) and [rate limits](../rate-limits.md). Unknown server codes become `HTTP_<status>`. Configuration and input errors use `CONFIG` and `INPUT`.

## Methods

- `getToolSpec`: Machine-readable list of every tool (no key needed) ([`GET /tool-spec`](../tools/getToolSpec.md))
- `chat`: Ask a question about activity in your account. ([`POST /chat`](../tools/dfy_chat.md))
- `getAnalytics`: Get a business analytics overview: AU credit balance, published article and social post counts, active workflow count, and workflow runs in the last 30 days. ([`GET /analytics`](../tools/dfy_get_analytics.md))
- `listCrmContacts`: List or search CRM contacts (leads) for this organization ([`GET /crm/contacts`](../tools/dfy_list_crm_contacts.md))
- `createContact`: Create a new CRM contact or update an existing one matched by email ([`POST /crm/contacts`](../tools/dfy_create_contact.md))
- `listAutomations`: List your active automations and their status. ([`GET /automations`](../tools/dfy_list_automations.md))
- `getContent`: Retrieve recent articles and completed posts for your account. ([`GET /content`](../tools/dfy_get_content.md))
- `createWebhook`: Register a destination for approved events ([`POST /webhooks`](../tools/dfy_create_webhook.md))
- `listWebhooks`: List all registered webhook endpoints for this organization, including their subscribed event types and active status ([`GET /webhooks`](../tools/dfy_list_webhooks.md))
- `revokeWebhook`: Stop event delivery to a registered webhook. ([`DELETE /webhooks/{id}`](../tools/dfy_revoke_webhook.md))
- `mediaCatalog`: List media capabilities and the remaining allowance. ([`GET /media`](../tools/dfy_media_catalog.md))
- `mediaEstimateVoiceover`: Free ([`POST /media/voiceover/estimate`](../tools/dfy_media_estimate_voiceover.md))
- `mediaVoiceover`: Reads the text in a stock voice and returns a link to the MP3 ([`POST /media/voiceover`](../tools/dfy_media_voiceover.md))
- `mediaEstimateMusic`: Free ([`POST /media/music/estimate`](../tools/dfy_media_estimate_music.md))
- `mediaMusic`: Makes an instrumental music bed (no vocals) that ends cleanly at the length asked for, and returns a link to the MP3. ([`POST /media/music`](../tools/dfy_media_music.md))
- `mediaUpload`: Stores your own finished MP4 (up to 60 seconds) for a dub ([`POST /media/uploads`](../tools/dfy_media_upload.md))
- `mediaEstimateDub`: Free ([`POST /media/dub/estimate`](../tools/dfy_media_estimate_dub.md))
- `mediaDub`: Gives your uploaded video a stock-voice voiceover and burned-in captions timed to the voice, with an optional music bed ([`POST /media/dub`](../tools/dfy_media_dub.md))
- `mediaFile`: A fresh link (good for an hour) to a voiceover, music bed or dub this account made. ([`GET /media/files/{fileId}`](../tools/dfy_media_file.md))
- `mediaEstimateVideo`: Free ([`POST /media/video/estimate`](../tools/dfy_media_estimate_video.md))
- `mediaCreateVideoJob`: Prepare a video script and shot list from a text brief. ([`POST /media/video/jobs`](../tools/dfy_media_create_video_job.md))
- `mediaGetVideoJob`: A video job's status, script, quote and finished files ([`GET /media/video/jobs/{id}`](../tools/dfy_media_get_video_job.md))
- `mediaRewriteVideoJob`: A new script for a draft, with an optional note such as shorter hook ([`POST /media/video/jobs/{id}/rewrite`](../tools/dfy_media_rewrite_video_job.md))
- `mediaSetVideoText`: Sets a draft's on-screen words: one super per script entry (null keeps it, empty string clears it) and the end card's lines and small line ([`POST /media/video/jobs/{id}/text`](../tools/dfy_media_set_video_text.md))
- `mediaApproveVideoJob`: Approves the script and returns the quote in quotedCredits ([`POST /media/video/jobs/{id}/approve`](../tools/dfy_media_approve_video_job.md))
- `mediaRenderVideoJob`: Holds the quoted credits (within this key's monthly cap) and starts the render ([`POST /media/video/jobs/{id}/render`](../tools/dfy_media_render_video_job.md))
- `mediaCancelVideoJob`: Cancels a job before its render starts ([`POST /media/video/jobs/{id}/cancel`](../tools/dfy_media_cancel_video_job.md))
- `mediaDownloadVideo`: A 15-minute link to one finished ratio of a rendered job. ([`GET /media/video/jobs/{id}/download/{ratio}`](../tools/dfy_media_download_video.md))
- `blogEstimate`: Get the credit quote for one review draft ([`GET /blog/estimate`](../tools/dfy_blog_estimate.md))
- `blogDraft`: Return a structured review draft using supplied evidence ([`POST /blog/drafts`](../tools/dfy_blog_draft.md))
- `clipsEstimate`: Estimate a clip batch without starting it ([`GET /clips/estimate`](../tools/dfy_clips_estimate.md))
- `credits`: Read the organization's spendable credit balance after holds. ([`GET /credits`](../tools/dfy_credits.md))
- `clipsCreateSource`: Reserve an upload link for a video to clip ([`POST /clips/sources`](../tools/dfy_clips_create_source.md))
- `clipsGetBatch`: One batch and where it stands: running, completed, failed or cancelled ([`GET /clips/batches/{id}`](../tools/dfy_clips_get_batch.md))
- `clipsListBatchClips`: The clips a batch cut: whether each is ready, and where a ready one sits in the source video ([`GET /clips/batches/{id}/clips`](../tools/dfy_clips_list_batch_clips.md))
