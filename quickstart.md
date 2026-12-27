# Quickstart

Make your first DFY AI call in about five minutes. You need a terminal with `curl`. Node.js 20 or newer is optional.

## 1. Sign up

[Make a free account](https://dashboard.doneforyou.com/signup). New accounts start with free credits.

## 2. Get a key

Open your [API keys page](https://dashboard.doneforyou.com/settings/api-keys) and choose **New Key**. Turn on **Media key** and keep the monthly credit cap low (the default is 50). Copy the key. You only see it once.

## 3. Set `DFY_API_KEY`

```bash
export DFY_API_KEY="paste-your-key-here"
```

On a server, put it in your secret manager instead. Never put the key in code, a web page or a chat.

## 4. Make a call

Ask what a short voiceover would cost. This call is free and makes nothing.

```bash
curl -s https://dashboard.doneforyou.com/api/external/v1/media/voiceover/estimate \
  -H "Authorization: Bearer $DFY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"text":"Welcome to my channel!"}'
```

You get a real quote back:

```json
{"characters":22,"credits":1,"lines":[{"action":"media_voiceover_1k_chars","units":1,"creditsEach":1}]}
```

Prefer JavaScript? Run `npm install dfy-ai` and save this as `first-call.mjs`:

```js
import { DfyAi } from 'dfy-ai'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })
const quote = await dfy.mediaEstimateVoiceover({ text: 'Welcome to my channel!' })
console.log('This voiceover would cost', quote.credits, 'credit(s)')
```

Run it with `node first-call.mjs`.

## 5. Make the real thing

Happy with the price? Send the same body to `POST /media/voiceover` (or call `dfy.mediaVoiceover`). You get back a link to your MP3. That call spends credits.

## Three rules that keep you safe

- **Keys stay on your server.** Never ship a key to a browser, an app bundle or a public repo. Revoke a leaked key on the API keys page.
- **Estimate before you spend.** Every paid call has a free estimate. Show the price to whoever is paying before you make the paid call.
- **Nothing publishes on its own.** Drafts, videos and voiceovers come back to you. You decide where they go.

## Next

- [Authentication and scopes](auth.md)
- [Every operation](credits.md), each with curl, JavaScript and Python
- [Errors](errors.md) and [rate limits](rate-limits.md)
- [Build with an AI assistant](setup-with-ai.md)
