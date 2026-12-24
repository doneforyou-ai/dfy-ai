# Errors

Every error has the same shape:

```json
{ "error": "A sentence a person can read", "code": "MACHINE_CODE" }
```

Branch on `code`, never on `error`: the sentence can change.

Retry guidance applies to reads. Before repeating any write, check the original request and its billing status. Stop if the outcome is unclear. Confirm the action with the owner and obtain approval for the current quote before spending credits.

| HTTP | code | What it means | What to do |
|---|---|---|---|
| 401 | `MISSING_AUTH` | No `Authorization: Bearer` header, or it is empty | Send the header |
| 401 | `INVALID_KEY` | The key is wrong or was deleted | Make a new key |
| 403 | `READ_ONLY_KEY` | A read-only key called a tool that changes data | Ask the key owner for write access only if you have approval to make this change |
| 403 | `KEY_SCOPE` | A scoped key called a route outside its scope | Check the [scope table](auth.md). Use a separate key with `blog` for drafts, `clips` for clipping or `media` for media operations |
| 429 | `RATE_LIMITED` | Over 100 calls a minute on this key | Wait, then retry ([rate-limits.md](rate-limits.md)) |
| 429 | `IP_RATE_LIMITED` | Over 300 calls a minute from one IP | Wait, then retry |
| 400 | `INVALID_BODY` | The JSON body failed a check; `error` says which field | Fix the field |
| 400 | `INVALID_QUERY` | A query parameter failed a check | Fix the parameter |
| 404 | `NOT_FOUND` | The batch, webhook, media file, upload or video job does not exist for this account (or video jobs are not open yet) | Check the ID and account. Batch reads return this until a batch exists |
| 404 | `WORKFLOWS_UNAVAILABLE` | The requested operation was retired | Use the tools in [operations](credits.md) |
| 500 | `INTERNAL_ERROR` | Something failed on our side | Retry reads once. For writes, reconcile the original request with support |

## Media API errors

The media routes ([auth.md](auth.md), `media` scope) add these codes.

| HTTP | code | What it means | What to do |
|---|---|---|---|
| 402 | `MEDIA_SPEND_CAP` | The call would take this key past its monthly media cap | Wait for the next month (UTC) or ask the owner to review the cap under Settings, API Keys |
| 402 | `INSUFFICIENT_CREDITS` | The account has fewer credits than the call takes | Stop and ask the owner to review available credits |
| 409 | `PRICE_CHANGED` | The price changed since your estimate or quote | Get a new estimate and explicit approval before proceeding |
| 413 | `UPLOAD_TOO_LARGE` | The upload is over 100 MB | Send a smaller file |
| 415 | `UNSUPPORTED_MEDIA` | The upload is not an MP4 (`Content-Type: video/mp4`) or could not be read | Send an MP4 |
| 422 | `VIDEO_TOO_LONG` | The upload is over 60 seconds | Trim it, then upload again |
| 422 | `VOICEOVER_TOO_LONG` | The script will not fit the video at a natural pace | Shorten the script; the estimate refuses it for free |
| 502 | `PROVIDER_FAILED` | The voice or music provider failed; nothing was charged | Confirm failure and get approval before trying again |
| 503 | `MEDIA_UNAVAILABLE` | Media generation is not set up on the server right now | Retry later |
| 400 | `INVALID_BRIEF` | A video brief or on-screen text failed a check; `details` lists why | Fix the brief or text |
| 422 | `SENSITIVE_BRIEF` | The brief names health conditions or real people | Remove them; video prompts are text only and never show real people |
| 409 | `WRONG_STATUS` | The video job is not in a state that allows this (for example, text after approve) | Read the job's `status` |
| 409 | `CONFLICT` | Another change to the same job landed first | Read the job, then retry |
| 502 | `SCRIPT_FAILED` | The script writer failed; nothing was charged | Confirm failure and get approval before trying again |
| 503 | `UNAVAILABLE` | The script writer is not configured | Retry later |
| 503 | `VENDOR_OUT_OF_CREDITS` | The video vendor is paused; nothing was held | Retry later |

**MCP endpoint** (`/api/mcp`): a missing or bad key returns HTTP 401 with JSON-RPC error `-32001` ("Unauthorized: invalid or missing API key"). Fix the key; retrying with the same key will not help. A blog-only key can use MCP. Other scoped combinations get this error ([auth.md](auth.md)).

## Drafts and estimates

| Code | Recovery |
|---|---|
| `PRICE_NOT_SET` | Staff have not enabled an action. Stop and request configuration. |
| `PRICE_CHANGED` | Only after confirmed rejection of the original request, fetch a fresh estimate and get approval again before using a new ID. |
| `INVALID_INPUT` | Check the field limits and remove unrecognized fields. |
| `INSUFFICIENT_AU` | Compare the accepted quote with `availableAu` from `GET /credits` using a separate clips key for the same account. This balance already excludes holds. If it falls short, wait for pending work or ask the account owner to review credits. Never submit a second request while settlement is uncertain. |
| `REQUEST_CONFLICT` | This ID belongs to another brief. Retrieve the original request. |
| `IN_PROGRESS` | Retry the identical request later with the original key and ID. |
| `DRAFT_FAILED` | Review the failed attempt. After confirmed failure get a new estimate and approval, then use a new ID. |
| `BILLING_UNCONFIRMED` | Stop and reconcile the original ID with support. Do not start another paid job. |

## Clipping uploads

| Code | Recovery |
|---|---|
| `INSUFFICIENT_CREDITS` | Compare `neededAu` and `availableAu` after holds. Review `shortfallAu` with the account owner or shorten the video and estimate again. Nothing was held. |
| `UPLOAD_LIMIT` | Too many open uploads. Wait for them to be processed. Unused ones are removed after 24 hours. |
| `PROVIDER_ERROR` | Check whether the host explicitly refused the upload. Otherwise, including a timeout or lost response, a slot may still be open. Do not retry automatically. Confirm cleanup with support first. |
| `NOT_CONFIGURED` | Clipping uploads are off on the server right now. Retry later. |

## Diagnose a blocked blog or clips request

1. Confirm the test account and environment with the key owner in **Settings, API Keys**. Use `blog` for both blog calls and `clips` for estimates, credits, reservations and batch reads. Only draft and source creation need write permission. For `INVALID_INPUT` compare the field names, units and limits with [OpenAPI](openapi.json). Use whole seconds rounded up, a byte count and a single-line title for a source.
2. Read the current estimate. A draft needs `quotedAu`. A source checks the minimum one-clip estimate for its duration. A larger planned batch has its own `totalAu`. A null or unavailable price means stop and ask the service operator to enable the missing action. Never substitute zero.
3. For a refused reservation, the REST error gives `neededAu`, `availableAu` and `shortfallAu`. The refusal places no hold. For a draft, compare its quote with a fresh `GET /credits` on the same account using a separate `clips` key. The client library returns the code without the raw error body. Use the same balance check when details are missing.
4. Available credits already exclude active holds. These endpoints do not report the total currently held. Do not subtract holds twice or infer them from the shortfall. Ask the account owner or support to check outstanding reservations in the billing ledger using the original request ID. Never send a key, brief, video or upload link to support. Resolve uncertain billing before retrying.

## Local adapter and client errors

| Code | Recovery |
|---|---|
| `CONFIG`, `TOOL_UNAVAILABLE` | Check the API origin, installed adapter and key binding. Run tools/list. If a write is absent, stop. |
| `INPUT`, `INVALID_INPUT` | Match the operation schema exactly. Use an ID from the same account as one path segment. |
| `DRAFT_PREFLIGHT` | The local quote differs. No draft was sent on this attempt. If a previous result is uncertain, preserve the original request ID, key and full input including the original quote. Reconcile with support or submit that identical approved request directly over REST to recover a completed result. Never change IDs to recover. |
| `APPROVAL_REQUIRED` | Stop and have the authorized operator review this exact action, input and fresh estimate. |
| `NETWORK`, `REQUEST_FAILED`, `INVALID_RESPONSE`, or an unknown HTTP code | Check service status and the original receipt or upload slot. A response failure can follow a successful write. Reconcile first. |

## Copy

| Code | Recovery |
|---|---|
| `INVALID_BRIEF` | A required brief field is missing or a value is out of range. `details.missingFields` lists what to add. Run the free estimate again first. |
| `PRICE_CHANGED` | The kind's price moved since your estimate. Estimate again and pass the new `credits`. |
| `MEDIA_SPEND_CAP` | This key's monthly cap (shared by copy and media calls) would be passed. Nothing was held. |
| `INSUFFICIENT_CREDITS` | Not enough credits after holds. Nothing was held. |
| `REQUEST_CONFLICT` | This `requestId` already started a job with a different brief. Use a new id. |
| `WRONG_STATUS` | The job is still writing, or has no version to revise or rate yet. Read the job and wait for `completed`. |
| `NOT_FOUND` | No job with that id for this account. |
