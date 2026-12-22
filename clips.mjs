import { DfyAi, DfyAiError } from './sdk/index.mjs'

const dfy = new DfyAi({ origin: process.env.DFY_TEST_ORIGIN, apiKey: process.env.DFY_CLIPS_KEY })
const estimate = await dfy.clipsEstimate({ sourceSeconds: 180, clips: 2 })
if (estimate.sourceHours !== 1 || estimate.clips !== 2) throw Error('Unexpected estimate')
if (estimate.totalAu !== null && (!Number.isSafeInteger(estimate.totalAu) || estimate.totalAu < 0)) {
  throw Error('Invalid estimate')
}

const { availableAu } = await dfy.credits()
if (!Number.isSafeInteger(availableAu)) throw Error('Balance unavailable')
if (estimate.totalAu === null) {
  console.log('Balance read. Pricing unavailable. Stop here.')
} else {
  console.log(availableAu >= estimate.totalAu ? 'Estimate covered' : 'Insufficient available credits')
}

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
      title: 'Synthetic workshop', sizeBytes: 1048576, sourceSeconds,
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
    try { return await input.question('Type RESERVE for one test upload slot or press Enter to cancel. ') }
    finally { input.close() }
  }))
}
