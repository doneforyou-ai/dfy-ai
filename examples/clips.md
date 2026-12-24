# Estimate clips without uploading a file

Run `node clips.mjs` at the export root with Node 20 or later, or save the blocks below together as `clips.mjs`. Set `DFY_API_KEY` to a key with the `clips` scope. The default command runs four free reads. Never forward your key to an upload or download link.

Starting a clip batch is not available through the API yet. You can estimate, reserve an upload for your video and follow a batch that already exists on your account.

```js
import { DfyAi, DfyAiError } from './sdk/index.mjs'

const dfy = new DfyAi({ origin: 'https://dashboard.doneforyou.com', apiKey: process.env.DFY_API_KEY })
const estimate = await dfy.clipsEstimate({ sourceSeconds: 180, clips: 2 })
if (estimate.sourceHours !== 1 || estimate.clips !== 2) throw Error('Unexpected estimate')
if (estimate.totalAu !== null && (!Number.isSafeInteger(estimate.totalAu) || estimate.totalAu < 0)) {
  throw Error('Invalid estimate')
}
```

## Check the available balance

This check spends nothing and places no hold. Another job can change the balance.

```js
const { availableAu } = await dfy.credits()
if (!Number.isSafeInteger(availableAu)) throw Error('Balance unavailable')
if (estimate.totalAu === null) {
  console.log('Balance read. Pricing unavailable. Stop here.')
} else {
  console.log(availableAu >= estimate.totalAu ? 'Estimate covered' : 'Insufficient available credits')
}
```

## Follow an existing batch

The made-up ID below returns `404 NOT_FOUND` for both reads. To check one of your own batches, set `DFY_BATCH_ID`. Wait at least 30 seconds between checks.

```js
const id = process.env.DFY_BATCH_ID || 'verification-missing'
for (const read of [() => dfy.clipsGetBatch({ id }), () => dfy.clipsListBatchClips({ id })]) {
  try {
    const result = await read()
    if (result.clips) console.log('Ready clips', result.clips.filter(c => c.status === 'ready').length)
    else console.log('Batch retrieved')
  } catch (error) {
    if (!(error instanceof DfyAiError && error.status === 404 && error.code === 'NOT_FOUND')) throw error
    console.log('No matching batch in this account.')
  }
}
```

## Reserve an upload only with approval

This last step is optional. It checks the minimum one-clip quote separately from the two-clip plan above and uses one upload slot. No file is sent. To try it with a writable `clips` key, run `node clips.mjs --reserve` in a private terminal. The earlier batch checks are independent of this reservation. The result is a project, never a batch.

```js
async function reserve(confirm) {
  const { totalAu, sourceSeconds, clips, sourcePriceSet, clipPriceSet } =
    await dfy.clipsEstimate({ sourceSeconds: 180, clips: 1 })
  if (sourceSeconds !== 180 || clips !== 1 || !sourcePriceSet || !clipPriceSet ||
      !Number.isSafeInteger(totalAu) || totalAu <= 0) return 'No reservation requested.'
  const balance = await dfy.credits()
  if (!Number.isSafeInteger(balance.availableAu) || balance.availableAu < totalAu ||
      await confirm() !== 'RESERVE') return 'No reservation requested.'
  try {
    const result = await dfy.clipsCreateSource({
      title: 'Workshop recording', sizeBytes: 1048576, sourceSeconds,
    })
    if (!result.project?.id || result.sourceSeconds !== sourceSeconds ||
        new URL(result.uploadUrl).protocol !== 'https:') throw Error()
    return 'Upload reserved. No file sent.'
  } catch (error) {
    const code = error instanceof DfyAiError ? error.code : 'INVALID_RESPONSE'
    throw Error(code + '. Check errors.md and reconcile the slot before any retry.')
  }
}

if (process.argv[2] === '--reserve') {
  console.log(await reserve(async () => {
    if (!process.stdin.isTTY || !process.stdout.isTTY) return ''
    const { createInterface } = await import('node:readline/promises')
    const input = createInterface({ input: process.stdin, output: process.stdout })
    try { return await input.question('Type RESERVE for one upload slot or press Enter to cancel. ') }
    finally { input.close() }
  }))
}
```

Keep the temporary upload URL private. This example discards it. An unused slot expires after a day. On an interrupted request or an unexpected response check for an existing slot with the account owner. Never reserve a replacement automatically.
