# Build with an AI assistant

Point your AI coding assistant (in Cursor, VS Code, Windsurf or your terminal) at this repo and give it this request. Do not paste your key into the chat.

> Build a server-side DFY AI integration. Read llms.txt, SKILL.md and openapi.json. The API base is https://dashboard.doneforyou.com/api/external/v1 and my key is in the DFY_API_KEY environment variable. Start with a free estimate. Show me the price before any paid call. Never publish anything or register a webhook without asking me.

## What a good integration does

1. Reads `DFY_API_KEY` on the server and stops if it is missing. The key never reaches a browser, a log or a prompt.
2. Uses the smallest [scope](auth.md) for the job, and one key per project.
3. Calls only the routes it needs, with inputs checked against [OpenAPI](openapi.json). Redirects are turned off.
4. Gets a free estimate first. On a missing quote or `PRICE_NOT_SET`, it stops. It shows the price and asks before spending.
5. Saves the request ID and exact input before a paid call. If the result is unclear, it follows the [error guide](errors.md) instead of retrying blindly.
6. Hands results back for review. Nothing is published, and webhooks are only added with your OK.

Every [operation page](credits.md) has a working curl, JavaScript and Python example to copy from. The [worked example](README.md) shows the whole estimate, approve and review loop.
