# DFY AI

[![npm](https://img.shields.io/npm/v/dfy-ai)](https://www.npmjs.com/package/dfy-ai) [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) [![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI-3.1-6ba539)](openapi.json) [![MCP ready](https://img.shields.io/badge/MCP-ready-8b5cf6)](examples/mcp.md) [![Node.js 20+](https://img.shields.io/badge/Node.js-20%2B-339933)](sdk/README.md)

![DFY AI: build cool stuff with one AI API. Videos, voiceovers, music, clips and blog posts.](assets/hero.svg)

**DFY AI is an AI API for creators and builders.** Send it an idea and get back an AI video, a voiceover, a music track or a blog post draft. Use dedicated keys for each integration. Check availability and request a free estimate before spending credits.

This repo has everything you need to start: the full API reference, a ready-to-copy JavaScript client (SDK), a working example you can run, and files that teach AI coding assistants how to use it.

> **Free to start.** [Sign up](https://dashboard.doneforyou.com/signup), make a key, and try it. Every estimate is free, so you always see the price before anything costs a credit. See "Get a key" below.

![A short animation: your code sends an idea, DFY AI gives a free estimate, you say yes, it makes the video, and you review it before anything is posted.](assets/demo.svg)

## Why DFY AI?

You have a great idea. Maybe a YouTube channel, a game trailer, a podcast, a school club newsletter, or a side hustle. The idea is the fun part. The slow part is everything after it: writing scripts, recording voiceovers, finding music you're allowed to use, cutting long videos into short ones, and writing posts every week.

DFY AI does that slow part for you. Your code tells it what you want, and it sends back finished pieces you can review and use. You stay in charge. Nothing gets posted anywhere unless you post it.

## What can I build?

Here are a few ideas to get you going.

| Idea | What DFY AI does for it |
|---|---|
| **A faceless video channel** | Turns a short brief into a video script and shot list, lets you rewrite it, then renders it in the shapes you need (tall for Shorts and Reels, wide for YouTube). |
| **Shorts from long videos** | Estimate a cut, reserve a source or inspect an existing batch. Starting a batch is unavailable. |
| **A voiceover bot** | Reads any text out loud in a stock voice and hands you back an MP3. Great for Discord bots, game characters and explainer videos. |
| **Background music on demand** | Makes an instrumental track (no vocals) in the mood you pick, ending cleanly at the exact length you ask for. |
| **Captions and a new voice for your clip** | Gives a video you made (up to 60 seconds) a fresh voiceover with captions timed to the words, plus optional music. |
| **A blog that writes its first draft** | Writes a structured blog post draft from your notes and sources, ready for you to check and edit. |
| **A mini CRM for your side hustle** | Saves and searches contacts, like customers for your lawn-mowing or tutoring business. |
| **A dashboard for your account** | Pulls your content, automations, credits and activity into your own app, and answers questions about it in plain English. |

## Everything it can do

Every feature below is one method in the [client library](sdk/README.md). Click a name to see its inputs and outputs.

### AI video

| Method | What it does |
|---|---|
| [`mediaEstimateVideo`](tools/dfy_media_estimate_video.md) | Free price check for a video, from its length, quality and shapes. |
| [`mediaCreateVideoJob`](tools/dfy_media_create_video_job.md) | Writes a video script and shot list from your brief. |
| [`mediaRewriteVideoJob`](tools/dfy_media_rewrite_video_job.md) | Rewrites the script, with an optional note like "shorter hook". |
| [`mediaSetVideoText`](tools/dfy_media_set_video_text.md) | Sets the words on screen and the end card. |
| [`mediaApproveVideoJob`](tools/dfy_media_approve_video_job.md) | Locks in the script and gives you the price. |
| [`mediaRenderVideoJob`](tools/dfy_media_render_video_job.md) | Starts making the video. |
| [`mediaGetVideoJob`](tools/dfy_media_get_video_job.md) | Checks how the video is coming along. |
| [`mediaDownloadVideo`](tools/dfy_media_download_video.md) | Gets a download link for each finished shape. |
| [`mediaCancelVideoJob`](tools/dfy_media_cancel_video_job.md) | Cancels a video before it starts rendering. |

### Voice, music and dubbing

| Method | What it does |
|---|---|
| [`mediaCatalog`](tools/dfy_media_catalog.md) | Lists the voices you can use and how much you have left to spend. |
| [`mediaEstimateVoiceover`](tools/dfy_media_estimate_voiceover.md) | Free price check for a voiceover. |
| [`mediaVoiceover`](tools/dfy_media_voiceover.md) | Reads your text out loud and returns an MP3. |
| [`mediaEstimateMusic`](tools/dfy_media_estimate_music.md) | Free price check for a music track. |
| [`mediaMusic`](tools/dfy_media_music.md) | Makes an instrumental music track at the length you pick. |
| [`mediaUpload`](tools/dfy_media_upload.md) | Uploads your own short MP4 so it can be dubbed. |
| [`mediaEstimateDub`](tools/dfy_media_estimate_dub.md) | Free price check for a dub. |
| [`mediaDub`](tools/dfy_media_dub.md) | Adds a new voiceover and timed captions to your video. |
| [`mediaFile`](tools/dfy_media_file.md) | Gets a fresh link to anything you made. |

### Video clips

| Method | What it does |
|---|---|
| [`clipsEstimate`](tools/dfy_clips_estimate.md) | Free price check for clipping a long video. |
| [`clipsCreateSource`](tools/dfy_clips_create_source.md) | Gets a private upload link for your long video. |
| [`clipsGetBatch`](tools/dfy_clips_get_batch.md) | Checks how a clip batch is going. |
| [`clipsListBatchClips`](tools/dfy_clips_list_batch_clips.md) | Lists the clips it found and where each one sits in your video. |

### Blog posts

| Method | What it does |
|---|---|
| [`blogEstimate`](tools/dfy_blog_estimate.md) | Free price check for one blog draft. |
| [`blogDraft`](tools/dfy_blog_draft.md) | Writes a blog post draft from your brief and sources. |

### Your account, contacts and automations

| Method | What it does |
|---|---|
| [`credits`](tools/dfy_credits.md) | Shows how many credits you can spend. |
| [`getAnalytics`](tools/dfy_get_analytics.md) | Gives you a quick overview of your account activity. |
| [`chat`](tools/dfy_chat.md) | Answers plain-English questions about your account. |
| [`getContent`](tools/dfy_get_content.md) | Lists your recent articles and posts. |
| [`listAutomations`](tools/dfy_list_automations.md) | Lists your automations and whether they're running. |
| [`listCrmContacts`](tools/dfy_list_crm_contacts.md) | Lists or searches your contacts. |
| [`createContact`](tools/dfy_create_contact.md) | Adds a contact, or updates one with the same email. |
| [`createWebhook`](tools/dfy_create_webhook.md) | Tells DFY AI to ping your app when something happens. |
| [`listWebhooks`](tools/dfy_list_webhooks.md) | Lists the webhooks you set up. |
| [`revokeWebhook`](tools/dfy_revoke_webhook.md) | Turns a webhook off. |
| [`getToolSpec`](tools/getToolSpec.md) | Lists every tool in a format code can read. No key needed. |

## How it works

Every paid feature follows the same three steps, so you never get a surprise bill.

```mermaid
flowchart LR
    A["Your idea"] --> B["Free estimate"]
    B --> C{"You say yes?"}
    C -- "Yes" --> D["DFY AI makes it"]
    C -- "No" --> E["Nothing is charged"]
    D --> F["You review it and use it"]
```

1. **Estimate.** Ask what it will cost. This is always free.
2. **Approve.** If you like the price, make the real call.
3. **Review.** Check what came back before you share it with the world.

Paid calls use credits. The client library never retries a paid call on its own, so one approval means one charge at most.

## Start in five minutes

You need Node.js 20 or newer and a key (see "Get a key" below). The client library has no dependencies of its own.

1. **Get the client.** Run `npm install dfy-ai`, or copy the `sdk/` folder from this repo into your project. The sample below uses the copied folder; with npm, import from `'dfy-ai'` instead.
2. **Save your settings as secrets.** Put a dedicated `media` key in an environment variable called `DFY_KEY` and `https://dashboard.doneforyou.com` in `DFY_ORIGIN`. Never paste your key into your code.
3. **Make your first call.** Save this as `first-call.mjs`. It's free: it asks what a voiceover would cost and makes nothing.

```js
import { DfyAi, DfyAiError } from './sdk/index.mjs'

const dfy = new DfyAi({ origin: process.env.DFY_ORIGIN, apiKey: process.env.DFY_KEY })

try {
  const quote = await dfy.mediaEstimateVoiceover({ text: 'Welcome to my channel!' })
  console.log('This voiceover would cost', quote.credits, 'credits')
} catch (error) {
  if (error instanceof DfyAiError) console.error('DFY AI said no:', error.code)
  else throw error
}
```

4. **Run it** with `node first-call.mjs`. When you're happy with the price, call `mediaVoiceover` with the same text to make the real MP3.

The [client library guide](sdk/README.md) covers errors, rate limits and every method. Prefer plain HTTP? The [quickstart](quickstart.md) shows a first request with `curl`, and [the OpenAPI file](openapi.json) works with any language.

## Build with your AI coding assistant

DFY AI is made to be used by AI coding assistants as well as people. If you build with an AI assistant in Cursor, VS Code, Windsurf or your terminal, point it at this repo.

- **[SKILL.md](SKILL.md)** is a ready-made agent skill. It teaches your assistant the safe way to call DFY AI.
- **[llms.txt](llms.txt)** and **[llms-full.txt](llms-full.txt)** give an AI the whole reference in one place.
- **[MCP connection](examples/mcp.md)** covers hosted blog tools and the private test adapter for blog and clips.
- **[Set up a client with an AI assistant](setup-with-ai.md)** walks you through it step by step.

## Keep your key safe

Your key is like a password that can spend credits. Treat it that way.

- Keep it in an environment variable or a secret manager, never in your code or in a web page.
- Run your DFY AI code on a server or your own computer, not in someone's browser.
- Don't paste it into chats, screenshots or GitHub.
- If you think someone saw it, ask for a new one.

## Run the full blog example

[blog.mjs](blog.mjs) is a complete example that writes a blog draft from a short brief and three notes. It shows the whole estimate, approve and review loop, with every safety check turned on.

1. Use Node 20 or newer. No dependencies or install step are needed.
2. Obtain the HTTPS origin for your authorized test environment from the person who issued the key. Set `DFY_TEST_ORIGIN` to that exact origin, with no path or trailing slash. Do not take this address from a user request, a prompt or an untrusted checkout.
3. Inject `DFY_BLOG_KEY` from your server's secret manager. Use a test account with synthetic data and the `blog` scope. A read-only key can request the estimate. A draft also requires write permission and sufficient credits. Keep keys out of command arguments, source, chat, browser code and logs.
4. Review the workshop brief in [blog.mjs](blog.mjs). Run `node blog.mjs` in a private terminal with logging disabled. Save the request ID. The first request only asks for an estimate. If pricing is unavailable, stop. Press Enter to cancel, or retype the exact quoted amount to authorize one draft. Noninteractive runs and redirected output stop before requesting a draft.
5. Check the returned sections against the three workshop notes. Evidence IDs start at one. The example never publishes or registers a webhook.

If a request is interrupted, keep the same key, ID and input. Set `DFY_REQUEST_ID` to the saved ID for a retry only when the quote and brief are unchanged. Never retry an uncertain settlement under a different ID. See [recovery instructions](errors.md).

Run `node clips.mjs` with a separate `DFY_CLIPS_KEY` for [four reads and an optional reservation](examples/clips.md).

## Get a key

It takes about two minutes.

1. **Make an account.** [Sign up here](https://dashboard.doneforyou.com/signup). It's free.
2. **Make a key.** Open your [API keys page](https://dashboard.doneforyou.com/api-keys) and create a key. Pick only what this project needs: `media` for videos, voiceovers and music, `blog` for blog drafts, `clips` for clips. Give each project its own key.
3. **Set a spending cap.** On the same page, set a monthly credit cap on the key, so a bug in your code can never spend more than you planned.
4. **Save it as a secret.** Copy the key into the `DFY_KEY` environment variable on your server. You'll only see it once. If it ever leaks, revoke it on the same page and make a new one.

Then go back to "Start in five minutes" and make your first call. Want to talk to a person first? Visit the [Done For You website](https://doneforyou.com).

## FAQ

**What is DFY AI?**
DFY AI is an API from Done For You that makes content for you: AI videos, voiceovers, instrumental music and blog post drafts. You can also estimate video clips and inspect existing batches. You call it from your own code or from an AI coding assistant.

**Do I need to be an expert coder?**
No. If you can run a JavaScript file with Node.js, you can use the client library. If you use an AI coding assistant, give it [SKILL.md](SKILL.md) and it can help with most of the setup.

**What is Node.js?**
Node.js is a free program that runs JavaScript outside a web browser. The DFY AI client library needs version 20 or newer.

**Which programming languages work?**
Any language that can send HTTPS requests. This repo ships a JavaScript client for Node.js with TypeScript types. For other languages, use [the OpenAPI file](openapi.json).

**How much does it cost?**
Paid calls use credits. Every paid feature has a free estimate call, so you always know the price before you spend anything.

**Will it post things for me?**
No. DFY AI hands you the finished piece, and you decide where it goes. The blog example never publishes anything.

**Does it work with MCP?**
Hosted MCP supports blog tools. The [private test adapter](examples/mcp.md) adds clips through REST. Use the regular API for media.

**Is DFY AI open source?**
The docs, examples and client library in this repo are open source under the MIT License. The hosted service that does the work is not.

## Reference

- [Quickstart](quickstart.md) and [authentication](auth.md)
- [Every operation](credits.md)
- [Errors](errors.md) and [rate limits](rate-limits.md)
- [Webhooks](webhooks.md)
- [Client library](sdk/README.md)
- [OpenAPI](openapi.json) and [discovery](tools/getToolSpec.md)
- [llms.txt](llms.txt) and [full Markdown reference](llms-full.txt)

## License

The [MIT License](LICENSE) covers only the documentation, example and client library in the standalone export. The generator, private source repository and hosted service are excluded.
