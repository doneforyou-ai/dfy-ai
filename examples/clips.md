# Estimate clips without uploading a file

Save these blocks in one module at the repository root. Use a dedicated server-side clips key and a trusted test origin. Never forward your key to an upload or download link.

```js
import { DfyAi, DfyAiError } from './sdk/index.mjs'

const dfy = new DfyAi({ origin: process.env.DFY_TEST_ORIGIN, apiKey: process.env.DFY_CLIPS_KEY })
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

Batch creation is unavailable. The synthetic ID should return `404 NOT_FOUND` for both reads. To check your own test batch, set `DFY_TEST_BATCH_ID`. Wait at least 30 seconds between checks.

```js
const id = process.env.DFY_TEST_BATCH_ID || 'verification-missing'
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
