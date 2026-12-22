# Operations and credits

Request a fresh estimate before paid work. Never infer a missing quote from an available balance.

| Operation | Call | Result |
|---|---|---|
| [`getToolSpec`](tools/getToolSpec.md) | `GET /tool-spec` | Machine-readable list of every tool (no key needed) |
| [`dfy_chat`](tools/dfy_chat.md) | `POST /chat` | Ask a question about activity in your account. |
| [`dfy_get_analytics`](tools/dfy_get_analytics.md) | `GET /analytics` | Get a business analytics overview: AU credit balance, published article and social post counts, active workflow count, and workflow runs in the last 30 days. |
| [`dfy_list_crm_contacts`](tools/dfy_list_crm_contacts.md) | `GET /crm/contacts` | List or search CRM contacts (leads) for this organization |
| [`dfy_create_contact`](tools/dfy_create_contact.md) | `POST /crm/contacts` | Create a new CRM contact or update an existing one matched by email |
| [`dfy_list_automations`](tools/dfy_list_automations.md) | `GET /automations` | List your active automations and their status. |
| [`dfy_get_content`](tools/dfy_get_content.md) | `GET /content` | Retrieve recent articles and completed posts for your account. |
| [`dfy_create_webhook`](tools/dfy_create_webhook.md) | `POST /webhooks` | Register a destination for approved events |
| [`dfy_list_webhooks`](tools/dfy_list_webhooks.md) | `GET /webhooks` | List all registered webhook endpoints for this organization, including their subscribed event types and active status |
| [`dfy_revoke_webhook`](tools/dfy_revoke_webhook.md) | `DELETE /webhooks/{id}` | Stop event delivery to a registered webhook. |
| [`dfy_media_catalog`](tools/dfy_media_catalog.md) | `GET /media` | List media capabilities and the remaining allowance. |
| [`dfy_media_estimate_voiceover`](tools/dfy_media_estimate_voiceover.md) | `POST /media/voiceover/estimate` | Free |
| [`dfy_media_voiceover`](tools/dfy_media_voiceover.md) | `POST /media/voiceover` | Reads the text in a stock voice and returns a link to the MP3 |
| [`dfy_media_estimate_music`](tools/dfy_media_estimate_music.md) | `POST /media/music/estimate` | Free |
| [`dfy_media_music`](tools/dfy_media_music.md) | `POST /media/music` | Makes an instrumental music bed (no vocals) that ends cleanly at the length asked for, and returns a link to the MP3. |
| [`dfy_media_upload`](tools/dfy_media_upload.md) | `POST /media/uploads` | Stores your own finished MP4 (up to 60 seconds) for a dub |
| [`dfy_media_estimate_dub`](tools/dfy_media_estimate_dub.md) | `POST /media/dub/estimate` | Free |
| [`dfy_media_dub`](tools/dfy_media_dub.md) | `POST /media/dub` | Gives your uploaded video a stock-voice voiceover and burned-in captions timed to the voice, with an optional music bed |
| [`dfy_media_file`](tools/dfy_media_file.md) | `GET /media/files/{fileId}` | A fresh link (good for an hour) to a voiceover, music bed or dub this account made. |
| [`dfy_media_estimate_video`](tools/dfy_media_estimate_video.md) | `POST /media/video/estimate` | Free |
| [`dfy_media_create_video_job`](tools/dfy_media_create_video_job.md) | `POST /media/video/jobs` | Prepare a video script and shot list from a text brief. |
| [`dfy_media_get_video_job`](tools/dfy_media_get_video_job.md) | `GET /media/video/jobs/{id}` | A video job's status, script, quote and finished files |
| [`dfy_media_rewrite_video_job`](tools/dfy_media_rewrite_video_job.md) | `POST /media/video/jobs/{id}/rewrite` | A new script for a draft, with an optional note such as shorter hook |
| [`dfy_media_set_video_text`](tools/dfy_media_set_video_text.md) | `POST /media/video/jobs/{id}/text` | Sets a draft's on-screen words: one super per script entry (null keeps it, empty string clears it) and the end card's lines and small line |
| [`dfy_media_approve_video_job`](tools/dfy_media_approve_video_job.md) | `POST /media/video/jobs/{id}/approve` | Approves the script and returns the quote in quotedCredits |
| [`dfy_media_render_video_job`](tools/dfy_media_render_video_job.md) | `POST /media/video/jobs/{id}/render` | Holds the quoted credits (within this key's monthly cap) and starts the render |
| [`dfy_media_cancel_video_job`](tools/dfy_media_cancel_video_job.md) | `POST /media/video/jobs/{id}/cancel` | Cancels a job before its render starts |
| [`dfy_media_download_video`](tools/dfy_media_download_video.md) | `GET /media/video/jobs/{id}/download/{ratio}` | A 15-minute link to one finished ratio of a rendered job. |
| [`dfy_blog_estimate`](tools/dfy_blog_estimate.md) | `GET /blog/estimate` | Get the credit quote for one review draft |
| [`dfy_blog_draft`](tools/dfy_blog_draft.md) | `POST /blog/drafts` | Return a structured review draft using supplied evidence |
| [`dfy_clips_estimate`](tools/dfy_clips_estimate.md) | `GET /clips/estimate` | Estimate a clip batch without starting it |
| [`dfy_credits`](tools/dfy_credits.md) | `GET /credits` | Read the organization's spendable credit balance after holds. |
| [`dfy_clips_create_source`](tools/dfy_clips_create_source.md) | `POST /clips/sources` | Reserve an upload link for a video to clip |
| [`dfy_clips_get_batch`](tools/dfy_clips_get_batch.md) | `GET /clips/batches/{id}` | One batch and where it stands: running, completed, failed or cancelled |
| [`dfy_clips_list_batch_clips`](tools/dfy_clips_list_batch_clips.md) | `GET /clips/batches/{id}/clips` | The clips a batch cut: whether each is ready, and where a ready one sits in the source video |
