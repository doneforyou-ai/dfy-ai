# Authentication

Every call goes to `https://dashboard.doneforyou.com/api/external/v1` and sends your key as a Bearer token:

```bash
curl https://dashboard.doneforyou.com/api/external/v1/media \
  -H "Authorization: Bearer $DFY_API_KEY"
```

Make keys on your [API keys page](https://dashboard.doneforyou.com/settings/api-keys). A key belongs to your account, not to one person. Revoke it on the same page and it stops working at once.

## Keep keys secret

- Read the key from an environment variable or a secret manager on your server.
- Never put it in browser code, an app bundle, a URL, a prompt or a public repo.
- Turn off redirects and header logging in your HTTP client.

## Pick a scope

Give each project its own key with only the scope it needs. A scoped key can call only its own routes. Anything else answers `403 KEY_SCOPE`.

| Scope | What it can do |
|---|---|
| `media` | Voiceovers, music, dubs and AI video, plus their free estimates. Each media key has a monthly credit cap you set. |
| `clips` | Estimate clips, read your spendable credits, reserve an upload and follow a clip batch. |
| `blog` | Estimate and request a blog draft for review. Blog keys start read-only. |
| No scope | Chat, analytics, contacts, content, automations and webhooks. |

## Read-only keys

Tick **Read-only** when you make a key. A read-only key can call reads and free estimates. A call that changes data or spends credits answers `403 READ_ONLY_KEY`. Each operation page says when it needs write access.

On `KEY_SCOPE` or `READ_ONLY_KEY`, stop and make the right key. Never swap in a stronger key to get past an error.

## MCP

The hosted MCP connector at `https://dashboard.doneforyou.com/api/mcp` works with a blog-only key or a key with no scope. Use REST for media and clips. See [MCP](examples/mcp.md).
