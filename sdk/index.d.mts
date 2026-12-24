// Generated from openapi.json by the DFY AI export. Do not edit by hand.

export type Error = {
  error: string;
  code: ErrorCode;
};

export type ErrorCode = "MISSING_AUTH" | "INVALID_KEY" | "READ_ONLY_KEY" | "KEY_SCOPE" | "RATE_LIMITED" | "IP_RATE_LIMITED" | "INVALID_BODY" | "INVALID_QUERY" | "NOT_FOUND" | "WORKFLOWS_UNAVAILABLE" | "INTERNAL_ERROR" | "MEDIA_SPEND_CAP" | "INSUFFICIENT_CREDITS" | "PRICE_CHANGED" | "MEDIA_UNAVAILABLE" | "PROVIDER_FAILED" | "VIDEO_TOO_LONG" | "VOICEOVER_TOO_LONG" | "UNSUPPORTED_MEDIA" | "UPLOAD_TOO_LARGE" | "INVALID_BRIEF" | "SENSITIVE_BRIEF" | "WRONG_STATUS" | "CONFLICT" | "SCRIPT_FAILED" | "UNAVAILABLE" | "VENDOR_OUT_OF_CREDITS" | "PRICE_NOT_SET" | "BILLING_UNCONFIRMED" | "INVALID_INPUT" | "DRAFT_FAILED" | "INSUFFICIENT_AU" | "IN_PROGRESS" | "REQUEST_CONFLICT" | "UPLOAD_LIMIT" | "PROVIDER_ERROR" | "NOT_CONFIGURED";

export type WebhookEvent = "blog.draft.completed" | "workflow.run.completed" | "crm.contact.created" | "au.balance.low";

export interface DfyAiOptions {
  /** The API origin. Defaults to https://dashboard.doneforyou.com. No path or trailing slash. */
  origin?: string;
  /** A DFY AI API key. Read it from a server-side secret store. Never ship it to a browser. */
  apiKey: string;
  /** Optional trusted transport. It receives the key and must reject redirects and honor the abort signal. Defaults to the global fetch in Node 20 or newer. */
  fetch?: typeof fetch;
  /** Request timeout in milliseconds. Default 90000. */
  timeoutMs?: number;
}

export declare class DfyAiError extends Error {
  /** HTTP status, or 0 when the request never completed. */
  status: number;
  /** The API error code, for example KEY_SCOPE or PRICE_CHANGED. See errors.md. */
  code: string;
  /** Seconds to wait before retrying, when the API sent a RateLimit-Reset header. */
  retryAfterSeconds?: number;
}

export type GetToolSpecResult = Record<string, unknown>;

export type ChatResult = {
  response?: string;
  intentType?: string;
  requestMode?: string;
  handoffCards?: Array<Record<string, unknown>>;
  dataSourcesQueried?: Array<string>;
  platformContext?: Record<string, unknown> | null;
};

export type ChatInput = {
  /** The message to send to DFY AI. */
  message: string;
  /** Optional prior conversation context (last 10 messages) */
  recentMessages?: Array<{
    role?: "user" | "assistant";
    content?: string;
  }>;
  /** Optional background for this request. Limit 2000 characters. */
  context?: string;
};

export type GetAnalyticsResult = {
  credits?: {
    currentBalance?: number;
    monthlyAllocated?: number;
    monthlyUsed?: number;
  };
  content?: {
    publishedArticles?: number;
    publishedSocialPosts?: number;
  };
  workflows?: {
    activeCount?: number;
    runsLast30Days?: number;
  };
  leads?: {
    totalContacts?: number;
  };
};

export type ListCrmContactsResult = {
  contacts?: Array<{
    id?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    jobTitle?: string;
    companyDomain?: string;
    lifecycleStage?: string;
    source?: string;
    lastActivityAt?: string;
    createdAt?: string;
    tags?: Array<string>;
  }>;
  total?: number;
  limit?: number;
  offset?: number;
};

export type ListCrmContactsInput = {
  /** Query value. */
  search?: string;
  /** Query value. */
  stage?: "lead" | "prospect" | "opportunity" | "customer" | "churned" | "other";
  /** Query value. */
  limit?: number;
  /** Query value. */
  offset?: number;
};

export type CreateContactResult = {
  contact?: {
    id?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    jobTitle?: string;
    companyDomain?: string;
    lifecycleStage?: string;
    source?: string;
    lastActivityAt?: string;
    createdAt?: string;
    tags?: Array<string>;
  };
  created?: boolean;
};

export type CreateContactInput = {
  /** Email address, used as the unique identifier for upsert matching */
  email: string;
  /** Full name convenience field, split into firstName/lastName on first space. Only used when neither firstName nor lastName is explicitly provided. */
  name?: string;
  /** Contact's first name. Takes precedence over the 'name' field. */
  firstName?: string;
  /** Contact's last name */
  lastName?: string;
  /** Phone number */
  phone?: string;
  /** Company name or domain */
  company?: string;
  /** Company domain */
  companyDomain?: string;
  /** Job title or role */
  jobTitle?: string;
  /** Lifecycle stage, defaults to 'lead' on create */
  lifecycleStage?: "lead" | "prospect" | "opportunity" | "customer" | "churned" | "other";
  /** Source attribution (e.g. 'linkedin', 'referral'). Defaults to 'external_api'. */
  source?: string;
  /** Up to 20 tags to label this contact */
  tags?: Array<string>;
  /** Free-form notes about this contact (max 2000 chars) */
  notes?: string;
};

export type ListAutomationsResult = {
  automations?: Array<{
    id?: string;
    type?: string;
    name?: string;
    status?: string;
    lastRunAt?: string;
    updatedAt?: string;
  }>;
};

export type ListAutomationsInput = {
  /** Query value. */
  includeInactive?: "true" | "false";
};

export type GetContentResult = {
  content?: Array<{
    id?: string;
    type?: string;
    title?: string;
    keyword?: string;
    summary?: string;
    sourceWorkflow?: string;
    url?: string;
    imageUrl?: string;
    publishedAt?: string;
    createdAt?: string;
  }>;
};

export type GetContentInput = {
  /** Query value. */
  type?: "article" | "social" | "all";
  /** Query value. */
  limit?: number;
};

export type CreateWebhookResult = {
  webhook?: {
    id?: string;
    url?: string;
    secretPrefix?: string;
    events?: Array<WebhookEvent>;
    auThreshold?: number | null;
    isActive?: boolean;
    createdAt?: string;
  };
  signingSecret?: string;
  message?: string;
};

export type CreateWebhookInput = {
  /** HTTPS URL that will receive POST requests for the subscribed events */
  url: string;
  /** List of event types to subscribe to */
  events: Array<WebhookEvent>;
  /** Required when subscribing to 'au.balance.low'. The event fires when total AU balance (regular + promo) drops to or below this value. */
  auThreshold?: number;
};

export type ListWebhooksResult = {
  webhooks?: Array<{
    id?: string;
    url?: string;
    secretPrefix?: string;
    events?: Array<WebhookEvent>;
    auThreshold?: number | null;
    isActive?: boolean;
    createdAt?: string;
  }>;
};

export type RevokeWebhookResult = {
  id?: string;
  revoked?: boolean;
};

export type RevokeWebhookInput = {
  /** The webhook ID returned by dfy_create_webhook or dfy_list_webhooks */
  id: string;
};

export type MediaCatalogResult = {
  /** Stock voices */
  voices?: unknown;
  /** Credits per unit of each media action */
  credits?: unknown;
  /** { capCredits, spentCredits, remainingCredits, monthStart } */
  spendCap?: unknown;
};

export type MediaEstimateVoiceoverResult = {
  /** Length of the text */
  characters?: unknown;
  /** Credits the call will take (estimate) or took */
  credits?: unknown;
  /** Array of { action, units, creditsEach }: how the credits add up */
  lines?: unknown;
};

export type MediaEstimateVoiceoverInput = {
  text: string;
  /** A stock voice name or ID from GET /media. */
  voice?: string;
};

export type MediaVoiceoverResult = {
  /** Id of the file; GET /media/files/{fileId} gives a fresh link */
  fileId?: unknown;
  /** Signed link to the file, good for an hour */
  url?: unknown;
  /** audio/mpeg or video/mp4 */
  contentType?: unknown;
  /** When the link stops working (ISO 8601) */
  expiresAt?: unknown;
  /** Credits taken */
  credits?: unknown;
  /** Length of the text read */
  characters?: unknown;
};

export type MediaVoiceoverInput = {
  /** Up to 5,000 characters */
  text: string;
  /** A stock voice name or ID from GET /media. */
  voice?: string;
};

export type MediaEstimateMusicResult = {
  /** Length asked for */
  seconds?: unknown;
  /** Credits the call will take (estimate) or took */
  credits?: unknown;
  /** Array of { action, units, creditsEach }: how the credits add up */
  lines?: unknown;
};

export type MediaEstimateMusicInput = {
  mood: string;
  seconds: number;
};

export type MediaMusicResult = {
  /** Id of the file; GET /media/files/{fileId} gives a fresh link */
  fileId?: unknown;
  /** Signed link to the file, good for an hour */
  url?: unknown;
  /** audio/mpeg or video/mp4 */
  contentType?: unknown;
  /** When the link stops working (ISO 8601) */
  expiresAt?: unknown;
  /** Credits taken */
  credits?: unknown;
  /** Length of the bed */
  seconds?: unknown;
};

export type MediaMusicInput = {
  /** The music in words, e.g. calm piano with a gentle pulse */
  mood: string;
  /** 10 to 120 */
  seconds: number;
};

export type MediaUploadResult = {
  /** Use it in dfy_media_dub */
  uploadId?: unknown;
  /** Length */
  seconds?: unknown;
  /** Frame width */
  width?: unknown;
  /** Frame height */
  height?: unknown;
  /** Whether it has a sound track */
  hasAudio?: unknown;
};

export type MediaUploadInput = {
  /** File bytes, sent as video/mp4. */
  file: Blob | ArrayBuffer | Uint8Array;
};

export type MediaEstimateDubResult = {
  /** Length of the upload */
  seconds?: unknown;
  /** Length of the script */
  characters?: unknown;
  /** Credits the call will take (estimate) or took */
  credits?: unknown;
  /** Array of { action, units, creditsEach }: how the credits add up */
  lines?: unknown;
};

export type MediaEstimateDubInput = {
  uploadId: string;
  script: string;
  musicMood?: string;
};

export type MediaDubResult = {
  /** Id of the file; GET /media/files/{fileId} gives a fresh link */
  fileId?: unknown;
  /** Signed link to the file, good for an hour */
  url?: unknown;
  /** audio/mpeg or video/mp4 */
  contentType?: unknown;
  /** When the link stops working (ISO 8601) */
  expiresAt?: unknown;
  /** Credits taken */
  credits?: unknown;
  /** Length of the finished video */
  seconds?: unknown;
};

export type MediaDubInput = {
  uploadId: string;
  /** What the voice says. About 2.8 words a second at most. */
  script: string;
  /** A stock voice name or ID from GET /media. */
  voice?: string;
  /** Leave out for no music */
  musicMood?: string;
  /** Default true */
  captions?: boolean;
  captionPosition?: "bottom" | "middle" | "top";
  font?: "sans" | "serif" | "mono";
  /** Default false */
  keepOriginalAudio?: boolean;
};

export type MediaFileResult = {
  /** The file */
  fileId?: unknown;
  /** Signed link */
  url?: unknown;
  /** When the link stops working */
  expiresAt?: unknown;
};

export type MediaFileInput = {
  fileId: string;
};

export type MediaEstimateVideoResult = {
  /** Credits the call will take (estimate) or took */
  credits?: unknown;
  /** Array of { action, units, creditsEach }: how the credits add up */
  lines?: unknown;
};

export type MediaEstimateVideoInput = {
  /** Seconds. 6 is a bumper: one shot and the end card. */
  length: 6 | 15 | 30 | 60;
  resolution: "720p" | "1080p";
  /** One render per ratio, each charged. 4:5 is the feed ratio. */
  aspectRatios: Array<"9:16" | "1:1" | "16:9" | "4:5">;
};

export type MediaCreateVideoJobResult = {
  /** Job id */
  id?: unknown;
  /** draft, approved, quoted, queued, rendering, rendered, rerolling, failed or cancelled */
  status?: unknown;
  /** Credits the render will take, set by approve */
  quotedCredits?: unknown;
  /** True while rendering: poll GET /media/video/jobs/{id} */
  busy?: unknown;
  /** The script and timing for each shot. */
  script?: unknown;
  /** Finished files: [{ aspectRatio, seconds }] */
  outputs?: unknown;
  /** Why the job failed, or null */
  error?: unknown;
};

export type MediaCreateVideoJobInput = {
  /** What the ad sells: name, one_liner, promise and cta (required), plus audience, problem, proof_points[], offer_lines[], url, tone, banned_words[]. Text only: no links to images or video. */
  brief: Record<string, unknown>;
  /** Seconds. 6 is a bumper: one shot and the end card. */
  length: 6 | 15 | 30 | 60;
  resolution: "720p" | "1080p";
  /** One render per ratio, each charged. 4:5 is the feed ratio. */
  aspectRatios: Array<"9:16" | "1:1" | "16:9" | "4:5">;
  /** Default voice_and_music. silent has no voice and no music; every word goes on screen. */
  audio?: "voice_and_music" | "voice_only" | "music_only" | "silent";
  /** A stock voice id (GET /media). Needed unless audio is music_only or silent. */
  voiceId?: string;
  /** The music in words. Needed unless audio is voice_only or silent. */
  musicMood?: string;
  /** primary, accent, text_on_dark (#RRGGBB) and font (sans, serif or mono). */
  brand?: Record<string, unknown>;
};

export type MediaGetVideoJobResult = {
  /** Job id */
  id?: unknown;
  /** draft, approved, quoted, queued, rendering, rendered, rerolling, failed or cancelled */
  status?: unknown;
  /** Credits the render will take, set by approve */
  quotedCredits?: unknown;
  /** True while rendering: poll GET /media/video/jobs/{id} */
  busy?: unknown;
  /** The script and timing for each shot. */
  script?: unknown;
  /** Finished files: [{ aspectRatio, seconds }] */
  outputs?: unknown;
  /** Why the job failed, or null */
  error?: unknown;
};

export type MediaGetVideoJobInput = {
  /** The video job id from dfy_media_create_video_job */
  id: string;
};

export type MediaRewriteVideoJobResult = {
  /** Job id */
  id?: unknown;
  /** draft, approved, quoted, queued, rendering, rendered, rerolling, failed or cancelled */
  status?: unknown;
  /** Credits the render will take, set by approve */
  quotedCredits?: unknown;
  /** True while rendering: poll GET /media/video/jobs/{id} */
  busy?: unknown;
  /** The script and timing for each shot. */
  script?: unknown;
  /** Finished files: [{ aspectRatio, seconds }] */
  outputs?: unknown;
  /** Why the job failed, or null */
  error?: unknown;
};

export type MediaRewriteVideoJobInput = {
  /** The video job id from dfy_media_create_video_job */
  id: string;
  note?: string;
};

export type MediaSetVideoTextResult = {
  /** Job id */
  id?: unknown;
  /** draft, approved, quoted, queued, rendering, rendered, rerolling, failed or cancelled */
  status?: unknown;
  /** Credits the render will take, set by approve */
  quotedCredits?: unknown;
  /** True while rendering: poll GET /media/video/jobs/{id} */
  busy?: unknown;
  /** The script and timing for each shot. */
  script?: unknown;
  /** Finished files: [{ aspectRatio, seconds }] */
  outputs?: unknown;
  /** Why the job failed, or null */
  error?: unknown;
};

export type MediaSetVideoTextInput = {
  /** The video job id from dfy_media_create_video_job */
  id: string;
  /** One per script entry, up to 80 characters each */
  supers?: Array<string>;
  /** { lines: up to 3 lines of 60 characters, small: up to 80 characters } */
  endCard?: Record<string, unknown>;
};

export type MediaApproveVideoJobResult = {
  /** Job id */
  id?: unknown;
  /** draft, approved, quoted, queued, rendering, rendered, rerolling, failed or cancelled */
  status?: unknown;
  /** Credits the render will take, set by approve */
  quotedCredits?: unknown;
  /** True while rendering: poll GET /media/video/jobs/{id} */
  busy?: unknown;
  /** The script and timing for each shot. */
  script?: unknown;
  /** Finished files: [{ aspectRatio, seconds }] */
  outputs?: unknown;
  /** Why the job failed, or null */
  error?: unknown;
};

export type MediaApproveVideoJobInput = {
  /** The video job id from dfy_media_create_video_job */
  id: string;
};

export type MediaRenderVideoJobResult = {
  /** Job id */
  id?: unknown;
  /** draft, approved, quoted, queued, rendering, rendered, rerolling, failed or cancelled */
  status?: unknown;
  /** Credits the render will take, set by approve */
  quotedCredits?: unknown;
  /** True while rendering: poll GET /media/video/jobs/{id} */
  busy?: unknown;
  /** The script and timing for each shot. */
  script?: unknown;
  /** Finished files: [{ aspectRatio, seconds }] */
  outputs?: unknown;
  /** Why the job failed, or null */
  error?: unknown;
};

export type MediaRenderVideoJobInput = {
  /** The video job id from dfy_media_create_video_job */
  id: string;
};

export type MediaCancelVideoJobResult = {
  /** Job id */
  id?: unknown;
  /** draft, approved, quoted, queued, rendering, rendered, rerolling, failed or cancelled */
  status?: unknown;
  /** Credits the render will take, set by approve */
  quotedCredits?: unknown;
  /** True while rendering: poll GET /media/video/jobs/{id} */
  busy?: unknown;
  /** The script and timing for each shot. */
  script?: unknown;
  /** Finished files: [{ aspectRatio, seconds }] */
  outputs?: unknown;
  /** Why the job failed, or null */
  error?: unknown;
};

export type MediaCancelVideoJobInput = {
  /** The video job id from dfy_media_create_video_job */
  id: string;
};

export type MediaDownloadVideoResult = {
  /** Signed link to the MP4 */
  url?: unknown;
  /** 900 */
  expiresInSeconds?: unknown;
};

export type MediaDownloadVideoInput = {
  /** The video job id from dfy_media_create_video_job */
  id: string;
  ratio: "9x16" | "1x1" | "16x9" | "4x5";
};

export type BlogEstimateResult = {
  quotedAu: number;
};

export type BlogDraftResult = {
  jobId: number;
  requestId: string;
  creditsUsed: number;
  title: string;
  metaDescription: string;
  sections: Array<{
    heading?: string;
    body?: string;
    evidenceIds?: Array<number>;
  }>;
  published: false;
  reviewRequired: true;
  reviewNotes: Array<string>;
  wordCount: number;
  structureScore: number;
};

export type BlogDraftInput = {
  /** Unique per key. Reuse only for identical retries. */
  requestId: string;
  /** From GET /blog/estimate */
  quotedAu: number;
  topic: string;
  audience: string;
  voice: string;
  evidence: Array<string>;
};

export type ClipsEstimateResult = {
  sourceHours: number;
  clips: number;
  totalAu: number | null;
  clipPriceSet: boolean;
  sourcePriceSet: boolean;
  sourceSeconds: number;
  auPerSourceHour: number | null;
  auPerClip: number | null;
  sourceAu: number | null;
  clipsAu: number | null;
};

export type ClipsEstimateInput = {
  /** Query value. */
  sourceSeconds: number;
  /** Query value. */
  clips: number;
};

export type CreditsResult = {
  availableAu: number;
};

export type ClipsCreateSourceResult = {
  project: {
    id: string;
    title: string;
  };
  uploadUrl: string;
  sourceSeconds: number;
};

export type ClipsCreateSourceInput = {
  title: string;
  /** The file size in bytes */
  sizeBytes: number;
  /** The video's length. The upload refuses a longer one, so round up */
  sourceSeconds: number;
};

export type ClipsGetBatchResult = {
  batch: {
    id: string;
    projectId: string;
    status: "running" | "completed" | "failed" | "cancelled";
    sourceSeconds: number;
    sourceHours: number;
    clipsRequested: number;
    auPerSourceHour: number;
    auPerClip: number;
    quotedAu: number;
    clipsRendered: number;
    settledAu: number;
    errorCode: string | null;
    createdAt: string;
    finishedAt: string | null;
  };
};

export type ClipsGetBatchInput = {
  id: string;
};

export type ClipsListBatchClipsResult = {
  batchId: string;
  status: "running" | "completed" | "failed" | "cancelled";
  clips: Array<{
    id: string;
    status: "processing" | "ready" | "flagged" | "discarded";
    startSeconds: number | null;
    endSeconds: number | null;
    headline: string | null;
    rationale: string | null;
    decision: string;
    flag: "did_not_pass" | null;
  }>;
};

export type ClipsListBatchClipsInput = {
  id: string;
};

export declare class DfyAi {
  constructor(options: DfyAiOptions);
  /** Machine-readable list of every tool (no key needed) `GET /tool-spec` */
  getToolSpec(): Promise<GetToolSpecResult>;
  /** Ask a question about activity in your account. `POST /chat` */
  chat(input: ChatInput): Promise<ChatResult>;
  /** Get a business analytics overview: AU credit balance, published article and social post counts, active workflow count, and workflow runs in the last 30 days. `GET /analytics` */
  getAnalytics(): Promise<GetAnalyticsResult>;
  /** List or search CRM contacts (leads) for this organization `GET /crm/contacts` */
  listCrmContacts(input?: ListCrmContactsInput): Promise<ListCrmContactsResult>;
  /** Create a new CRM contact or update an existing one matched by email Changes data or spends from your balance: confirm intent first. `POST /crm/contacts` */
  createContact(input: CreateContactInput): Promise<CreateContactResult>;
  /** List your active automations and their status. `GET /automations` */
  listAutomations(input?: ListAutomationsInput): Promise<ListAutomationsResult>;
  /** Retrieve recent articles and completed posts for your account. `GET /content` */
  getContent(input?: GetContentInput): Promise<GetContentResult>;
  /** Register a destination for approved events Changes data or spends from your balance: confirm intent first. `POST /webhooks` */
  createWebhook(input: CreateWebhookInput): Promise<CreateWebhookResult>;
  /** List all registered webhook endpoints for this organization, including their subscribed event types and active status `GET /webhooks` */
  listWebhooks(): Promise<ListWebhooksResult>;
  /** Stop event delivery to a registered webhook. Changes data or spends from your balance: confirm intent first. `DELETE /webhooks/{id}` */
  revokeWebhook(input: RevokeWebhookInput): Promise<RevokeWebhookResult>;
  /** List media capabilities and the remaining allowance. `GET /media` */
  mediaCatalog(): Promise<MediaCatalogResult>;
  /** Free `POST /media/voiceover/estimate` */
  mediaEstimateVoiceover(input: MediaEstimateVoiceoverInput): Promise<MediaEstimateVoiceoverResult>;
  /** Reads the text in a stock voice and returns a link to the MP3 Changes data or spends from your balance: confirm intent first. `POST /media/voiceover` */
  mediaVoiceover(input: MediaVoiceoverInput): Promise<MediaVoiceoverResult>;
  /** Free `POST /media/music/estimate` */
  mediaEstimateMusic(input: MediaEstimateMusicInput): Promise<MediaEstimateMusicResult>;
  /** Makes an instrumental music bed (no vocals) that ends cleanly at the length asked for, and returns a link to the MP3. Changes data or spends from your balance: confirm intent first. `POST /media/music` */
  mediaMusic(input: MediaMusicInput): Promise<MediaMusicResult>;
  /** Stores your own finished MP4 (up to 60 seconds) for a dub Changes data or spends from your balance: confirm intent first. `POST /media/uploads` */
  mediaUpload(input: MediaUploadInput): Promise<MediaUploadResult>;
  /** Free `POST /media/dub/estimate` */
  mediaEstimateDub(input: MediaEstimateDubInput): Promise<MediaEstimateDubResult>;
  /** Gives your uploaded video a stock-voice voiceover and burned-in captions timed to the voice, with an optional music bed Changes data or spends from your balance: confirm intent first. `POST /media/dub` */
  mediaDub(input: MediaDubInput): Promise<MediaDubResult>;
  /** A fresh link (good for an hour) to a voiceover, music bed or dub this account made. `GET /media/files/{fileId}` */
  mediaFile(input: MediaFileInput): Promise<MediaFileResult>;
  /** Free `POST /media/video/estimate` */
  mediaEstimateVideo(input: MediaEstimateVideoInput): Promise<MediaEstimateVideoResult>;
  /** Prepare a video script and shot list from a text brief. Changes data or spends from your balance: confirm intent first. `POST /media/video/jobs` */
  mediaCreateVideoJob(input: MediaCreateVideoJobInput): Promise<MediaCreateVideoJobResult>;
  /** A video job's status, script, quote and finished files `GET /media/video/jobs/{id}` */
  mediaGetVideoJob(input: MediaGetVideoJobInput): Promise<MediaGetVideoJobResult>;
  /** A new script for a draft, with an optional note such as shorter hook Changes data or spends from your balance: confirm intent first. `POST /media/video/jobs/{id}/rewrite` */
  mediaRewriteVideoJob(input: MediaRewriteVideoJobInput): Promise<MediaRewriteVideoJobResult>;
  /** Sets a draft's on-screen words: one super per script entry (null keeps it, empty string clears it) and the end card's lines and small line Changes data or spends from your balance: confirm intent first. `POST /media/video/jobs/{id}/text` */
  mediaSetVideoText(input: MediaSetVideoTextInput): Promise<MediaSetVideoTextResult>;
  /** Approves the script and returns the quote in quotedCredits Changes data or spends from your balance: confirm intent first. `POST /media/video/jobs/{id}/approve` */
  mediaApproveVideoJob(input: MediaApproveVideoJobInput): Promise<MediaApproveVideoJobResult>;
  /** Holds the quoted credits (within this key's monthly cap) and starts the render Changes data or spends from your balance: confirm intent first. `POST /media/video/jobs/{id}/render` */
  mediaRenderVideoJob(input: MediaRenderVideoJobInput): Promise<MediaRenderVideoJobResult>;
  /** Cancels a job before its render starts Changes data or spends from your balance: confirm intent first. `POST /media/video/jobs/{id}/cancel` */
  mediaCancelVideoJob(input: MediaCancelVideoJobInput): Promise<MediaCancelVideoJobResult>;
  /** A 15-minute link to one finished ratio of a rendered job. `GET /media/video/jobs/{id}/download/{ratio}` */
  mediaDownloadVideo(input: MediaDownloadVideoInput): Promise<MediaDownloadVideoResult>;
  /** Get the credit quote for one review draft `GET /blog/estimate` */
  blogEstimate(): Promise<BlogEstimateResult>;
  /** Return a structured review draft using supplied evidence Changes data or spends from your balance: confirm intent first. `POST /blog/drafts` */
  blogDraft(input: BlogDraftInput): Promise<BlogDraftResult>;
  /** Estimate a clip batch without starting it `GET /clips/estimate` */
  clipsEstimate(input: ClipsEstimateInput): Promise<ClipsEstimateResult>;
  /** Read the organization's spendable credit balance after holds. `GET /credits` */
  credits(): Promise<CreditsResult>;
  /** Reserve an upload link for a video to clip Changes data or spends from your balance: confirm intent first. `POST /clips/sources` */
  clipsCreateSource(input: ClipsCreateSourceInput): Promise<ClipsCreateSourceResult>;
  /** One batch and where it stands: running, completed, failed or cancelled `GET /clips/batches/{id}` */
  clipsGetBatch(input: ClipsGetBatchInput): Promise<ClipsGetBatchResult>;
  /** The clips a batch cut: whether each is ready, and where a ready one sits in the source video `GET /clips/batches/{id}/clips` */
  clipsListBatchClips(input: ClipsListBatchClipsInput): Promise<ClipsListBatchClipsResult>;
}

export declare const operations: Record<string, [string, string]>;
