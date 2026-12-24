// Generated from openapi.json by the DFY AI export. Do not edit by hand.

const knownErrors = new Set(["MISSING_AUTH", "INVALID_KEY", "READ_ONLY_KEY", "KEY_SCOPE", "RATE_LIMITED", "IP_RATE_LIMITED", "INVALID_BODY", "INVALID_QUERY", "NOT_FOUND", "WORKFLOWS_UNAVAILABLE", "INTERNAL_ERROR", "MEDIA_SPEND_CAP", "INSUFFICIENT_CREDITS", "PRICE_CHANGED", "MEDIA_UNAVAILABLE", "PROVIDER_FAILED", "VIDEO_TOO_LONG", "VOICEOVER_TOO_LONG", "UNSUPPORTED_MEDIA", "UPLOAD_TOO_LARGE", "INVALID_BRIEF", "SENSITIVE_BRIEF", "WRONG_STATUS", "CONFLICT", "SCRIPT_FAILED", "UNAVAILABLE", "VENDOR_OUT_OF_CREDITS", "PRICE_NOT_SET", "BILLING_UNCONFIRMED", "INVALID_INPUT", "DRAFT_FAILED", "INSUFFICIENT_AU", "IN_PROGRESS", "REQUEST_CONFLICT", "UPLOAD_LIMIT", "PROVIDER_ERROR", "NOT_CONFIGURED"])

function matches(value, rule) {
  if (rule.enum && !rule.enum.includes(value)) return false
  if (Object.hasOwn(rule, 'const')) return value === rule.const
  if (Array.isArray(rule.type)) return rule.type.some(type => matches(value, { ...rule, type }))
  if (rule.type === 'null') return value === null
  if (rule.type === 'array') return Array.isArray(value) && value.every(item => matches(item, rule.items ?? {}))
  if (rule.type === 'object') {
    return value !== null && typeof value === 'object' && !Array.isArray(value) &&
      (rule.required ?? []).every(name => Object.hasOwn(value, name)) &&
      Object.entries(rule.properties ?? {}).every(([name, spec]) => !Object.hasOwn(value, name) || matches(value[name], spec))
  }
  if (rule.type === 'integer') return Number.isSafeInteger(value) &&
    (rule.minimum == null || value >= rule.minimum) && (rule.maximum == null || value <= rule.maximum)
  if (rule.type === 'number') return Number.isFinite(value)
  return !rule.type || typeof value === rule.type
}

export class DfyAiError extends Error {
  constructor(message, { status = 0, code = 'REQUEST_FAILED', retryAfterSeconds } = {}) {
    super(message)
    this.name = 'DfyAiError'
    this.status = status
    this.code = code
    this.retryAfterSeconds = retryAfterSeconds
  }
}

export class DfyAi {
  #origin
  #key
  #fetch
  #timeout

  constructor({ origin = 'https://dashboard.doneforyou.com', apiKey, fetch: request = globalThis.fetch, timeoutMs = 90000 } = {}) {
    if (typeof origin !== 'string' || typeof apiKey !== 'string' || !/^[A-Za-z0-9._~-]+$/.test(apiKey)) {
      throw new DfyAiError('Pass apiKey. Read the key from a server secret store.', { code: 'CONFIG' })
    }
    let host
    try { host = new URL(origin) } catch { throw new DfyAiError('Check the origin.', { code: 'CONFIG' }) }
    if (host.protocol !== 'https:' || host.origin !== origin || host.port || origin.includes(apiKey)) {
      throw new DfyAiError('Use the exact HTTPS origin with no path, port or credentials.', { code: 'CONFIG' })
    }
    if (typeof request !== 'function') throw new DfyAiError('No fetch available. Use Node 20 or newer.', { code: 'CONFIG' })
    if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 2147483647) {
      throw new DfyAiError('Invalid timeoutMs.', { code: 'CONFIG' })
    }
    this.#origin = host.origin
    this.#key = apiKey
    this.#fetch = request
    this.#timeout = timeoutMs
  }

  async #call([verb, template, pathParams, query, bodyType, fields, required, output], input = {}) {
    let url, body
    const headers = { Accept: 'application/json' }
    if (template !== '/tool-spec') headers.Authorization = 'Bearer ' + this.#key
    try {
      if (!input || typeof input !== 'object' || Array.isArray(input)) throw Error()
      const values = Object.fromEntries(Object.entries(input))
      if (Object.keys(values).some(name => !fields.includes(name)) ||
          required.some(name => values[name] == null)) throw Error()
      const path = template.replace(/\{(\w+)\}/g, (_, name) => {
        const value = values[name]
        if (typeof value !== 'string' || !/^[A-Za-z0-9_-]+$/.test(value)) throw Error()
        return value
      })
      const target = new URL(this.#origin + '/api/external/v1' + path)
      for (const name of Object.keys(query)) {
        const value = values[name]
        if (value == null) continue
        if (!matches(value, query[name])) throw Error()
        target.searchParams.set(name, String(value))
      }
      url = target.href
      if (target.origin !== this.#origin || url.includes(this.#key) || decodeURIComponent(url).includes(this.#key)) throw Error()
      if (bodyType) headers['Content-Type'] = bodyType
      if (bodyType === 'application/json') {
        for (const name of [...pathParams, ...Object.keys(query)]) delete values[name]
        body = JSON.stringify(values)
        const serialized = JSON.parse(body)
        if (body.includes(this.#key) || required.some(name => !pathParams.includes(name) && !Object.hasOwn(query, name) &&
          serialized[name] == null)) throw Error()
      } else if (bodyType) {
        body = values.file
        if (!(body instanceof Blob || body instanceof ArrayBuffer || body instanceof Uint8Array) ||
            !(body.size ?? body.byteLength)) throw Error()
      }
    } catch {
      throw new DfyAiError('Check the input against the operation schema.', { code: 'INPUT' })
    }

    let response, result
    const signal = AbortSignal.timeout(this.#timeout)
    try {
      response = await this.#fetch(url, { method: verb, headers, body, redirect: 'error', signal })
      result = await response.json()
    } catch {
      if (!response || signal.aborted) {
        throw new DfyAiError('Request interrupted. Do not retry automatically. Reconcile the original operation first.', { code: 'NETWORK' })
      }
    }
    if (!response.ok) {
      const raw = response.headers?.get?.('RateLimit-Reset')
      const wait = typeof raw === 'string' && /^\d+$/.test(raw) ? Number(raw) : undefined
      const retryAfterSeconds = Number.isSafeInteger(wait) ? wait : undefined
      const code = knownErrors.has(result?.code) ? result.code : 'HTTP_' + response.status
      throw new DfyAiError(code + '. Check the error guide before retrying.', { status: response.status, code, retryAfterSeconds })
    }
    if (!result || typeof result !== 'object' || Array.isArray(result) ||
        !matches(result, output) || JSON.stringify(result).includes(this.#key)) {
      throw new DfyAiError('Unexpected response. Check the original request before retrying.', { status: response.status, code: 'INVALID_RESPONSE' })
    }
    return result
  }

  /** Machine-readable list of every tool (no key needed) */
  getToolSpec(input) { return this.#call(["GET", "/tool-spec", [], {}, null, [], [], {}], input) }

  /** Ask a question about activity in your account. */
  chat(input) { return this.#call(["POST", "/chat", [], {}, "application/json", ["message", "recentMessages", "context"], ["message"], {}], input) }

  /** Get a business analytics overview: AU credit balance, published article and social post counts, active workflow count, and workflow runs in the last 30 days. */
  getAnalytics(input) { return this.#call(["GET", "/analytics", [], {}, null, [], [], {}], input) }

  /** List or search CRM contacts (leads) for this organization */
  listCrmContacts(input) { return this.#call(["GET", "/crm/contacts", [], {"search": {"type": "string"}, "stage": {"type": "string", "enum": ["lead", "prospect", "opportunity", "customer", "churned", "other"]}, "limit": {"type": "integer", "minimum": 1, "maximum": 100}, "offset": {"type": "integer", "minimum": 0, "maximum": 100000}}, null, ["search", "stage", "limit", "offset"], [], {}], input) }

  /** Create a new CRM contact or update an existing one matched by email Changes data or spends from your balance: confirm intent first. */
  createContact(input) { return this.#call(["POST", "/crm/contacts", [], {}, "application/json", ["email", "name", "firstName", "lastName", "phone", "company", "companyDomain", "jobTitle", "lifecycleStage", "source", "tags", "notes"], ["email"], {}], input) }

  /** List your active automations and their status. */
  listAutomations(input) { return this.#call(["GET", "/automations", [], {"includeInactive": {"type": "string", "enum": ["true", "false"]}}, null, ["includeInactive"], [], {}], input) }

  /** Retrieve recent articles and completed posts for your account. */
  getContent(input) { return this.#call(["GET", "/content", [], {"type": {"type": "string", "enum": ["article", "social", "all"]}, "limit": {"type": "integer", "minimum": 1, "maximum": 50}}, null, ["type", "limit"], [], {}], input) }

  /** Register a destination for approved events Changes data or spends from your balance: confirm intent first. */
  createWebhook(input) { return this.#call(["POST", "/webhooks", [], {}, "application/json", ["url", "events", "auThreshold"], ["url", "events"], {}], input) }

  /** List all registered webhook endpoints for this organization, including their subscribed event types and active status */
  listWebhooks(input) { return this.#call(["GET", "/webhooks", [], {}, null, [], [], {}], input) }

  /** Stop event delivery to a registered webhook. Changes data or spends from your balance: confirm intent first. */
  revokeWebhook(input) { return this.#call(["DELETE", "/webhooks/{id}", ["id"], {}, null, ["id"], ["id"], {}], input) }

  /** List media capabilities and the remaining allowance. */
  mediaCatalog(input) { return this.#call(["GET", "/media", [], {}, null, [], [], {}], input) }

  /** Free */
  mediaEstimateVoiceover(input) { return this.#call(["POST", "/media/voiceover/estimate", [], {}, "application/json", ["text", "voice"], ["text"], {}], input) }

  /** Reads the text in a stock voice and returns a link to the MP3 Changes data or spends from your balance: confirm intent first. */
  mediaVoiceover(input) { return this.#call(["POST", "/media/voiceover", [], {}, "application/json", ["text", "voice"], ["text"], {}], input) }

  /** Free */
  mediaEstimateMusic(input) { return this.#call(["POST", "/media/music/estimate", [], {}, "application/json", ["mood", "seconds"], ["mood", "seconds"], {}], input) }

  /** Makes an instrumental music bed (no vocals) that ends cleanly at the length asked for, and returns a link to the MP3. Changes data or spends from your balance: confirm intent first. */
  mediaMusic(input) { return this.#call(["POST", "/media/music", [], {}, "application/json", ["mood", "seconds"], ["mood", "seconds"], {}], input) }

  /** Stores your own finished MP4 (up to 60 seconds) for a dub Changes data or spends from your balance: confirm intent first. */
  mediaUpload(input) { return this.#call(["POST", "/media/uploads", [], {}, "video/mp4", ["file"], ["file"], {}], input) }

  /** Free */
  mediaEstimateDub(input) { return this.#call(["POST", "/media/dub/estimate", [], {}, "application/json", ["uploadId", "script", "musicMood"], ["uploadId", "script"], {}], input) }

  /** Gives your uploaded video a stock-voice voiceover and burned-in captions timed to the voice, with an optional music bed Changes data or spends from your balance: confirm intent first. */
  mediaDub(input) { return this.#call(["POST", "/media/dub", [], {}, "application/json", ["uploadId", "script", "voice", "musicMood", "captions", "captionPosition", "font", "keepOriginalAudio"], ["uploadId", "script"], {}], input) }

  /** A fresh link (good for an hour) to a voiceover, music bed or dub this account made. */
  mediaFile(input) { return this.#call(["GET", "/media/files/{fileId}", ["fileId"], {}, null, ["fileId"], ["fileId"], {}], input) }

  /** Free */
  mediaEstimateVideo(input) { return this.#call(["POST", "/media/video/estimate", [], {}, "application/json", ["length", "resolution", "aspectRatios"], ["length", "resolution", "aspectRatios"], {}], input) }

  /** Prepare a video script and shot list from a text brief. Changes data or spends from your balance: confirm intent first. */
  mediaCreateVideoJob(input) { return this.#call(["POST", "/media/video/jobs", [], {}, "application/json", ["brief", "length", "resolution", "aspectRatios", "audio", "voiceId", "musicMood", "brand"], ["brief", "length", "resolution", "aspectRatios"], {}], input) }

  /** A video job's status, script, quote and finished files */
  mediaGetVideoJob(input) { return this.#call(["GET", "/media/video/jobs/{id}", ["id"], {}, null, ["id"], ["id"], {}], input) }

  /** A new script for a draft, with an optional note such as shorter hook Changes data or spends from your balance: confirm intent first. */
  mediaRewriteVideoJob(input) { return this.#call(["POST", "/media/video/jobs/{id}/rewrite", ["id"], {}, "application/json", ["id", "note"], ["id"], {}], input) }

  /** Sets a draft's on-screen words: one super per script entry (null keeps it, empty string clears it) and the end card's lines and small line Changes data or spends from your balance: confirm intent first. */
  mediaSetVideoText(input) { return this.#call(["POST", "/media/video/jobs/{id}/text", ["id"], {}, "application/json", ["id", "supers", "endCard"], ["id"], {}], input) }

  /** Approves the script and returns the quote in quotedCredits Changes data or spends from your balance: confirm intent first. */
  mediaApproveVideoJob(input) { return this.#call(["POST", "/media/video/jobs/{id}/approve", ["id"], {}, null, ["id"], ["id"], {}], input) }

  /** Holds the quoted credits (within this key's monthly cap) and starts the render Changes data or spends from your balance: confirm intent first. */
  mediaRenderVideoJob(input) { return this.#call(["POST", "/media/video/jobs/{id}/render", ["id"], {}, null, ["id"], ["id"], {}], input) }

  /** Cancels a job before its render starts Changes data or spends from your balance: confirm intent first. */
  mediaCancelVideoJob(input) { return this.#call(["POST", "/media/video/jobs/{id}/cancel", ["id"], {}, null, ["id"], ["id"], {}], input) }

  /** A 15-minute link to one finished ratio of a rendered job. */
  mediaDownloadVideo(input) { return this.#call(["GET", "/media/video/jobs/{id}/download/{ratio}", ["id", "ratio"], {}, null, ["id", "ratio"], ["id", "ratio"], {}], input) }

  /** Get the credit quote for one review draft */
  blogEstimate(input) { return this.#call(["GET", "/blog/estimate", [], {}, null, [], [], {"type": "object", "properties": {"quotedAu": {"type": "integer", "minimum": 1}}, "required": ["quotedAu"]}], input) }

  /** Return a structured review draft using supplied evidence Changes data or spends from your balance: confirm intent first. */
  blogDraft(input) { return this.#call(["POST", "/blog/drafts", [], {}, "application/json", ["requestId", "quotedAu", "topic", "audience", "voice", "evidence"], ["requestId", "quotedAu", "topic", "audience", "voice", "evidence"], {"type": "object", "properties": {"jobId": {"type": "integer"}, "requestId": {"type": "string"}, "creditsUsed": {"type": "integer"}, "title": {"type": "string"}, "metaDescription": {"type": "string"}, "sections": {"type": "array", "items": {"type": "object", "properties": {"heading": {"type": "string"}, "body": {"type": "string"}, "evidenceIds": {"type": "array", "items": {"type": "integer"}}}}}, "published": {"const": false}, "reviewRequired": {"const": true}, "reviewNotes": {"type": "array", "items": {"type": "string"}}, "wordCount": {"type": "integer"}, "structureScore": {"type": "integer"}}, "required": ["jobId", "requestId", "creditsUsed", "title", "metaDescription", "sections", "published", "reviewRequired", "reviewNotes", "wordCount", "structureScore"]}], input) }

  /** Estimate a clip batch without starting it */
  clipsEstimate(input) { return this.#call(["GET", "/clips/estimate", [], {"sourceSeconds": {"type": "integer", "minimum": 1, "maximum": 36000}, "clips": {"type": "integer", "minimum": 1, "maximum": 200}}, null, ["sourceSeconds", "clips"], ["sourceSeconds", "clips"], {"type": "object", "properties": {"sourceHours": {"type": "integer"}, "clips": {"type": "integer"}, "totalAu": {"type": ["integer", "null"]}, "clipPriceSet": {"type": "boolean"}, "sourcePriceSet": {"type": "boolean"}, "sourceSeconds": {"type": "integer"}, "auPerSourceHour": {"type": ["integer", "null"]}, "auPerClip": {"type": ["integer", "null"]}, "sourceAu": {"type": ["integer", "null"]}, "clipsAu": {"type": ["integer", "null"]}}, "required": ["sourceHours", "clips", "totalAu", "clipPriceSet", "sourcePriceSet", "sourceSeconds", "auPerSourceHour", "auPerClip", "sourceAu", "clipsAu"]}], input) }

  /** Read the organization's spendable credit balance after holds. */
  credits(input) { return this.#call(["GET", "/credits", [], {}, null, [], [], {"type": "object", "properties": {"availableAu": {"type": "number"}}, "required": ["availableAu"]}], input) }

  /** Reserve an upload link for a video to clip Changes data or spends from your balance: confirm intent first. */
  clipsCreateSource(input) { return this.#call(["POST", "/clips/sources", [], {}, "application/json", ["title", "sizeBytes", "sourceSeconds"], ["title", "sizeBytes", "sourceSeconds"], {"type": "object", "properties": {"project": {"type": "object", "properties": {"id": {"type": "string"}, "title": {"type": "string"}}, "required": ["id", "title"]}, "uploadUrl": {"type": "string"}, "sourceSeconds": {"type": "integer"}}, "required": ["project", "uploadUrl", "sourceSeconds"]}], input) }

  /** One batch and where it stands: running, completed, failed or cancelled */
  clipsGetBatch(input) { return this.#call(["GET", "/clips/batches/{id}", ["id"], {}, null, ["id"], ["id"], {"type": "object", "properties": {"batch": {"type": "object", "properties": {"id": {"type": "string"}, "projectId": {"type": "string"}, "status": {"type": "string", "enum": ["running", "completed", "failed", "cancelled"]}, "sourceSeconds": {"type": "integer"}, "sourceHours": {"type": "integer"}, "clipsRequested": {"type": "integer"}, "auPerSourceHour": {"type": "integer"}, "auPerClip": {"type": "integer"}, "quotedAu": {"type": "integer"}, "clipsRendered": {"type": "integer"}, "settledAu": {"type": "integer"}, "errorCode": {"type": ["string", "null"]}, "createdAt": {"type": "string"}, "finishedAt": {"type": ["string", "null"]}}, "required": ["id", "projectId", "status", "sourceSeconds", "sourceHours", "clipsRequested", "auPerSourceHour", "auPerClip", "quotedAu", "clipsRendered", "settledAu", "errorCode", "createdAt", "finishedAt"]}}, "required": ["batch"]}], input) }

  /** The clips a batch cut: whether each is ready, and where a ready one sits in the source video */
  clipsListBatchClips(input) { return this.#call(["GET", "/clips/batches/{id}/clips", ["id"], {}, null, ["id"], ["id"], {"type": "object", "properties": {"batchId": {"type": "string"}, "status": {"type": "string", "enum": ["running", "completed", "failed", "cancelled"]}, "clips": {"type": "array", "items": {"type": "object", "properties": {"id": {"type": "string"}, "status": {"type": "string", "enum": ["processing", "ready", "flagged", "discarded"]}, "startSeconds": {"type": ["number", "null"]}, "endSeconds": {"type": ["number", "null"]}, "headline": {"type": ["string", "null"]}, "rationale": {"type": ["string", "null"]}, "decision": {"type": "string"}, "flag": {"type": ["string", "null"], "enum": ["did_not_pass", null]}}, "required": ["id", "status", "startSeconds", "endSeconds", "headline", "rationale", "decision", "flag"]}}}, "required": ["batchId", "status", "clips"]}], input) }

}

export const operations = {
  "getToolSpec": [
    "GET",
    "/tool-spec"
  ],
  "chat": [
    "POST",
    "/chat"
  ],
  "getAnalytics": [
    "GET",
    "/analytics"
  ],
  "listCrmContacts": [
    "GET",
    "/crm/contacts"
  ],
  "createContact": [
    "POST",
    "/crm/contacts"
  ],
  "listAutomations": [
    "GET",
    "/automations"
  ],
  "getContent": [
    "GET",
    "/content"
  ],
  "createWebhook": [
    "POST",
    "/webhooks"
  ],
  "listWebhooks": [
    "GET",
    "/webhooks"
  ],
  "revokeWebhook": [
    "DELETE",
    "/webhooks/{id}"
  ],
  "mediaCatalog": [
    "GET",
    "/media"
  ],
  "mediaEstimateVoiceover": [
    "POST",
    "/media/voiceover/estimate"
  ],
  "mediaVoiceover": [
    "POST",
    "/media/voiceover"
  ],
  "mediaEstimateMusic": [
    "POST",
    "/media/music/estimate"
  ],
  "mediaMusic": [
    "POST",
    "/media/music"
  ],
  "mediaUpload": [
    "POST",
    "/media/uploads"
  ],
  "mediaEstimateDub": [
    "POST",
    "/media/dub/estimate"
  ],
  "mediaDub": [
    "POST",
    "/media/dub"
  ],
  "mediaFile": [
    "GET",
    "/media/files/{fileId}"
  ],
  "mediaEstimateVideo": [
    "POST",
    "/media/video/estimate"
  ],
  "mediaCreateVideoJob": [
    "POST",
    "/media/video/jobs"
  ],
  "mediaGetVideoJob": [
    "GET",
    "/media/video/jobs/{id}"
  ],
  "mediaRewriteVideoJob": [
    "POST",
    "/media/video/jobs/{id}/rewrite"
  ],
  "mediaSetVideoText": [
    "POST",
    "/media/video/jobs/{id}/text"
  ],
  "mediaApproveVideoJob": [
    "POST",
    "/media/video/jobs/{id}/approve"
  ],
  "mediaRenderVideoJob": [
    "POST",
    "/media/video/jobs/{id}/render"
  ],
  "mediaCancelVideoJob": [
    "POST",
    "/media/video/jobs/{id}/cancel"
  ],
  "mediaDownloadVideo": [
    "GET",
    "/media/video/jobs/{id}/download/{ratio}"
  ],
  "blogEstimate": [
    "GET",
    "/blog/estimate"
  ],
  "blogDraft": [
    "POST",
    "/blog/drafts"
  ],
  "clipsEstimate": [
    "GET",
    "/clips/estimate"
  ],
  "credits": [
    "GET",
    "/credits"
  ],
  "clipsCreateSource": [
    "POST",
    "/clips/sources"
  ],
  "clipsGetBatch": [
    "GET",
    "/clips/batches/{id}"
  ],
  "clipsListBatchClips": [
    "GET",
    "/clips/batches/{id}/clips"
  ]
}
