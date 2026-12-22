# Authentication

Use a dedicated test key in a server-side secret manager. Send it as a Bearer token over HTTPS. Disable redirects and authorization logging. Never enter a key in a prompt, client-side code or a URL.

| Access | Intended use |
|---|---|
| General | Chat, analytics, contacts, content, automations and webhooks |
| `blog` | Estimate a draft. Requesting a draft also requires write access and explicit confirmation |
| `clips` | Estimate, read available credits, reserve an upload with write permission, check a batch and list its clips |
| `media` | Catalog, estimates, files, audio and video operations |

Use a separate key for each integration. Start with read-only access. On `KEY_SCOPE`, confirm the operation and select the matching scope. On `READ_ONLY_KEY`, stop until the account owner explicitly authorizes that write. Never use a more powerful key to work around an unexpected error.

Hosted MCP supports a blog-only key or a general unscoped key. Use REST for media. For clips use REST or the [private test adapter](examples/mcp.md). Confirm actual tool names with authenticated discovery. Availability can differ by environment.
