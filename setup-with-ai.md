# Set up a DFY AI integration

Give your coding assistant the public reference and synthetic data only. Keep the API key and environment configuration on your server.

1. Check [discovery](tools/getToolSpec.md) without credentials. Confirm the operation is available. Use hosted [MCP](examples/mcp.md) only if your client supports private headers.
2. Choose the smallest [scope](auth.md) for the [operation](credits.md). Bind a dedicated test credential and a fixed origin on the server. Reject redirects.
3. Follow the [worked example](README.md). Allow only the approved method and route. Validate inputs against [OpenAPI](openapi.json). Never let a prompt, caller or tool response choose the server or supply request headers.
4. Start with an estimate. Stop on a missing quote or `PRICE_NOT_SET`. Show the brief and quote privately and get explicit consent before spending.
5. Save the ID and exact input securely before submitting one draft. Follow the [error guide](errors.md) if the outcome is unclear.
6. Check the result against the evidence and confirm that `published` is false. Publication and webhook registration each require separate approval. Keep briefs, responses and credentials out of logs.
