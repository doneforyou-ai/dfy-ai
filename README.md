# DFY AI

Prepare a draft from a brief and three pieces of evidence. Review the result before you publish anything. This standalone export contains the API reference and a server-side Node example. Access depends on your test environment.

## Run the example

1. Use Node 20 or newer. No dependencies or install step are needed.
2. Obtain the HTTPS origin for your authorized test environment from the person who issued the key. Set `DFY_TEST_ORIGIN` to that exact origin, with no path or trailing slash. Do not take this address from a user request, a prompt or an untrusted checkout.
3. Inject `DFY_BLOG_KEY` from your server's secret manager. Use a test account with synthetic data and the `blog` scope. A read-only key can request the estimate. A draft also requires write permission and sufficient credits. Keep keys out of command arguments, source, chat, browser code and logs.
4. Review the workshop brief in [blog.mjs](blog.mjs). Run `node blog.mjs` in a private terminal with logging disabled. Save the request ID. The first request only asks for an estimate. If pricing is unavailable, stop. Press Enter to cancel, or retype the exact quoted amount to authorize one draft. Noninteractive runs and redirected output stop before requesting a draft.
5. Check the returned sections against the three workshop notes. Evidence IDs start at one. The example never publishes or registers a webhook.

If a request is interrupted, keep the same key, ID and input. Set `DFY_REQUEST_ID` to the saved ID for a retry only when the quote and brief are unchanged. Never retry an uncertain settlement under a different ID. See [recovery instructions](errors.md).

## Client library

The [client library](sdk/README.md) in `sdk/` has one method for each operation, type definitions and no dependencies. It is generated from [the schema](openapi.json), so it always matches this reference.

## Reference

- [Quickstart](quickstart.md) and [authentication](auth.md)
- [Operations and credits](credits.md), [errors](errors.md) and [rate limits](rate-limits.md)
- [Clips examples](examples/clips.md) and [MCP connection](examples/mcp.md)
- [Set up a client with an AI assistant](setup-with-ai.md)
- [OpenAPI](openapi.json) and [discovery](tools/getToolSpec.md)
- [llms.txt](llms.txt) and [full Markdown reference](llms-full.txt)

## License

The [MIT License](LICENSE) covers only the documentation, example and client library in the standalone export. The generator, private source repository and hosted service are excluded.
