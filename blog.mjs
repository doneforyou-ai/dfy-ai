// Run with Node 20 or newer: DFY_API_KEY=... node blog.mjs. Use a key with the blog scope and write access.
import { pathToFileURL } from 'node:url'
import { randomUUID } from 'node:crypto'
import { createInterface } from 'node:readline/promises'

function validateConfig(origin, key, requestId) {
  if (typeof origin !== 'string' || typeof key !== 'string' || !/^[A-Za-z0-9._~-]+$/.test(key)) {
    throw Error('Set DFY_API_KEY to a key with the blog scope.')
  }
  let host
  try { host = new URL(origin) } catch { throw Error('Check the API origin.') }
  if (host.protocol !== 'https:' || host.origin !== origin || host.port || origin.includes(key)) {
    throw Error('Use the exact trusted HTTPS origin without a path, port or credentials.')
  }
  if (typeof requestId !== 'string' || !/^[a-zA-Z0-9_-]{12,80}$/.test(requestId) ||
      /dfy_/i.test(requestId) || requestId.includes(key)) throw Error('Check DFY_REQUEST_ID.')
}

export async function demo({ origin, key, requestId, confirm, request = fetch }) {
  validateConfig(origin, key, requestId)
  async function call(path, body) {
    let response, result
    try {
      response = await request(origin + '/api/external/v1/blog/' + path, {
        method: body ? 'POST' : 'GET',
        redirect: 'error',
        signal: AbortSignal.timeout(90000),
        headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
      })
      result = await response.json()
    } catch {
      throw Error('Request interrupted. Keep the request ID and check its status before retrying.')
    }
    if (!response.ok) {
      if (!body && response.status === 503 && result?.code === 'PRICE_NOT_SET') return null
      const codes = ['PRICE_CHANGED', 'READ_ONLY_KEY', 'KEY_SCOPE', 'INVALID_KEY', 'INSUFFICIENT_AU',
        'IN_PROGRESS', 'REQUEST_CONFLICT', 'BILLING_UNCONFIRMED', 'DRAFT_FAILED', 'PRICE_NOT_SET']
      const reason = codes.includes(result?.code) ? result.code : 'Request failed'
      throw Error(reason + '. Check errors.md and retain the original request ID.')
    }
    if (response.status !== 200 || !result || typeof result !== 'object' || Array.isArray(result) || JSON.stringify(result).includes(key)) throw Error('Unexpected API response.')
    return result
  }

  const quote = await call('estimate')
  if (!quote) return { status: 'PRICE_NOT_SET. Stop until pricing is enabled.' }
  const { quotedAu } = quote
  if (!Number.isSafeInteger(quotedAu) || quotedAu <= 0) throw Error('No valid quote.')
  if (await confirm(quotedAu) !== String(quotedAu)) return { status: 'No draft requested.' }
  const draft = await call('drafts', {
    requestId, quotedAu, topic: 'Organizing a workshop', audience: 'Makers',
    voice: 'Practical and friendly',
    evidence: ['Group tools by use.', 'Label each shelf.', 'Return tools after each project.'],
  })
  const nonempty = value => typeof value === 'string' && value.trim().length > 0
  if (!nonempty(draft.title) || !nonempty(draft.metaDescription) ||
      !Number.isSafeInteger(draft.jobId) || draft.jobId <= 0 ||
      !Number.isSafeInteger(draft.wordCount) || draft.wordCount <= 0 ||
      !Number.isSafeInteger(draft.structureScore) ||
      !Array.isArray(draft.reviewNotes) || !draft.reviewNotes.every(nonempty) ||
      draft.published !== false || draft.reviewRequired !== true || draft.requestId !== requestId ||
      draft.creditsUsed !== quotedAu || !Array.isArray(draft.sections) || !draft.sections.length ||
      !draft.sections.every(s => nonempty(s?.heading) && nonempty(s.body) && Array.isArray(s.evidenceIds) && s.evidenceIds.length &&
        s.evidenceIds.every(n => Number.isInteger(n) && n >= 1 && n <= 3))) {
    throw Error('Unexpected draft. Reconcile the original request ID before trying again.')
  }
  return { status: 'Ready for human review. Nothing published.', draft }
}

const ORIGIN = 'https://dashboard.doneforyou.com'

async function main() {
  const requestId = process.env.DFY_REQUEST_ID || randomUUID()
  validateConfig(ORIGIN, process.env.DFY_API_KEY, requestId)
  console.log('Retain this request ID for recovery', requestId)
  const result = await demo({
    origin: ORIGIN, key: process.env.DFY_API_KEY, requestId,
    async confirm(amount) {
      if (!process.stdin.isTTY || !process.stdout.isTTY) return ''
      const input = createInterface({ input: process.stdin, output: process.stdout })
      try { return await input.question('Retype the quoted ' + amount + ' credits to approve this draft, or press Enter to stop. ') }
      finally { input.close() }
    },
  })
  console.log(result.status)
  if (result.draft && process.stdout.isTTY) console.log(JSON.stringify({ jobId: result.draft.jobId, title: result.draft.title, sections: result.draft.sections, reviewNotes: result.draft.reviewNotes }, null, 2))
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1 })
}
