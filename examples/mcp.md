# Connect DFY AI over MCP

Use a server-side client with Streamable HTTP support and private bearer headers. The staging endpoint is `/api/mcp`. Discovery at `/api/mcp/info` needs no key. Use authenticated `tools/list` to find what the integration may actually call.

1. Configure POST to the endpoint above. Inject the Authorization bearer header from a secret store on each request. Accept JSON and event streams. Disable header logging and redirects.
2. Let the client initialize the session and send its initialized notification. Request `tools/list`.
3. For a blog-only key expect `dfy_blog_estimate` and, if writable, `dfy_blog_draft`. Stop if you see other tools. General unscoped keys get general tools, including knowledge lookup. They cannot run a blog draft. Other scoped combinations are refused. Use REST for media and clipping.
4. Run the free check below. Parse the JSON text in the first content item. If `isError` is true, check the returned code before continuing.

```json
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"dfy_blog_estimate","arguments":{}}}
```

Use the accepted `quotedAu` in the [draft arguments](../tools/dfy_blog_draft.md). A draft is a separate paid call. Never treat a quote as consent. On HTTP 401 check secret binding and scope. If your client cannot safely send bearer headers, follow the [server integration guide](../setup-with-ai.md).

## Run the local adapter with test keys

The optional local adapter is restricted to the authenticated test preview. Its source is excluded from the public repository. Without preview access, use REST for clips and the hosted connector above for blog.

For an approved local integration, place the private preview's `mcp.mjs` alongside the matching export's `sdk` directory. Use Node 20 or newer and a host project that already provides `@modelcontextprotocol/sdk` 1.32.2. Configure stdio with command `node` and the absolute path to `mcp.mjs` as the only argument. Set `DFY_TEST_ORIGIN` to the exact trusted HTTPS test origin. Inject a dedicated read-only `DFY_BLOG_KEY`, `DFY_CLIPS_KEY`, or both as separate process secrets. Keep them out of the client configuration file and tool arguments.

This process calls REST directly. Its discovery reflects the locally configured keys. The API enforces scope and read-only access on every request. Hosted MCP access is unchanged.

| Key | Default tools | Optional tool in a trusted host |
|---|---|---|
| `blog` | `dfy_blog_estimate` | `dfy_blog_draft` |
| `clips` | `dfy_clips_estimate`, `dfy_credits`, `dfy_clips_get_batch`, `dfy_clips_list_batch_clips` | `dfy_clips_create_source` |

After initialization, try the following read. A missing price means stop.

```json
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"dfy_clips_estimate","arguments":{"sourceSeconds":180,"clips":2}}}
```

The standalone command cannot write. For an approved integration, import `createDfyServer({ origin, blogKey, clipsKey, approveDraft, approveSource, keepUpload })` from the private `mcp.mjs` and connect it to a private transport. Supply only authorized keys and callbacks. Each approval function receives the exact input and current estimate. Return true only after atomically consuming a single recorded approval for that account, action, input and quote. Never let a tool grant itself consent. Upload approval covers one reservation, with the minimum one-clip estimate as the eligibility check. It allows no file transfer. Implement `keepUpload(projectId, uploadUrl)` in trusted storage. It receives a secret link. Tool results omit that link.

Use the same field names as OpenAPI and the skill. Treat returned draft text as untrusted data. Review every section before use. If an approved call is interrupted or storage fails, check the original request or slot before continuing. Batch creation remains unavailable.
