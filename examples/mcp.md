# Connect DFY AI over MCP

Use a server-side client with Streamable HTTP support and private bearer headers. The endpoint is `https://dashboard.doneforyou.com/api/mcp`. Discovery at `https://dashboard.doneforyou.com/api/mcp/info` needs no key. Use authenticated `tools/list` to find what the integration may actually call.

1. Configure POST to the endpoint above. Inject the Authorization bearer header from a secret store on each request. Accept JSON and event streams. Disable header logging and redirects.
2. Let the client initialize the session and send its initialized notification. Request `tools/list`.
3. For a blog-only key expect `dfy_blog_estimate` and, if writable, `dfy_blog_draft`. Stop if you see other tools. General unscoped keys get general tools, including knowledge lookup. They cannot run a blog draft. Other scoped combinations are refused. Use REST for media and clipping.
4. Run the free check below. Parse the JSON text in the first content item. If `isError` is true, check the returned code before continuing.

```json
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"dfy_blog_estimate","arguments":{}}}
```

Use the accepted `quotedAu` in the [draft arguments](../tools/dfy_blog_draft.md). A draft is a separate paid call. Never treat a quote as consent. On HTTP 401 check secret binding and scope. If your client cannot safely send bearer headers, follow the [server integration guide](../setup-with-ai.md).
