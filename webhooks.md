# Webhooks

Only register an HTTPS destination after recording approval. For a blog draft, the latest decision must also match the organization, hook ID and exact destination. 

| Event | When it fires |
|---|---|
| `blog.draft.completed` | A review draft is saved and settled. The approved destination gets the job ID and publication flag, without draft content. |
| `workflow.run.completed` | A workflow run finishes |
| `crm.contact.created` | A contact is created through the API |
| `au.balance.low` | Your credit balance drops to or below `auThreshold` (required for this event) |

## What a delivery looks like

DFY AI sends a `POST` with a JSON body `{ "event", "orgId", "timestamp", "data" }` and these headers:

| Header | Value |
|---|---|
| `X-DFY-Event` | The event name |
| `X-DFY-Delivery` | A unique id for this delivery (use it to skip repeats) |
| `X-DFY-Attempt` | 1, 2 or 3 |
| `X-DFY-Signature` | The signature (below) |

Answer with any `2xx` within 10 seconds. Otherwise DFY AI tries again, up to 3 attempts in all, waiting 1 second and then 2 seconds. `au.balance.low` fires once each time the balance crosses the threshold, not on every call below it.

## Verify deliveries

Keep the signing secret private. Verify the signature on the original request bytes with HMAC-SHA256 and a constant-time comparison before processing an event. Ignore duplicate delivery IDs.
