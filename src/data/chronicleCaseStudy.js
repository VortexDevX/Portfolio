export const chronicleCaseStudy = {
  eyebrow: "Full-Stack & Android Case Study",
  title: "Chronicle",
  subtitle:
    "Self-Hosted Media Tracker, Novel Reader, and Android Companion",
  liveUrl: "https://chroniclex.vercel.app/",
  githubUrl: "https://github.com/VortexDevX/Chronicle",
  repositoryLabel: "github.com/VortexDevX/Chronicle",
  summary:
    "A self-hosted library and reading tracker for Anime, Manhwa, Donghua, and Light Novels built with Next.js App Router, React, Zustand, MongoDB, and a Kotlin Android shell. Combines manual progress logging, a bounded release-checking cron pipeline, private Cloudflare R2 novel storage, and delivery-aware push and Telegram alerts.",
  productSurfaces: [
    "Public product landing page with discovery routes (/robots.txt, /sitemap.xml, /manifest.webmanifest, /llms.txt)",
    "Authenticated web dashboard for Home, Library, Updates, Shelves, Droppedyard, Analytics, and Cron History",
    "Hosted novel catalogue, customizable reader, saved passages, and admin-only TXT/Markdown upload console",
    "Native Kotlin Android WebView wrapper with persistent sessions, offline recovery, and Firebase push alerts",
  ],
  stats: [
    { label: "Product type", value: "Web + Android" },
    { label: "Media types", value: "4 Formats" },
    { label: "Cron batch cap", value: "200 / run" },
    { label: "Source code", value: "Open (MIT)" },
  ],
  media: [
    {
      id: "dark",
      mode: "dark",
      title: "Home — Dark theme",
      caption:
        "Dark-mode Home screen featuring the collapsible navigation rail, rotating Light Novel spotlight with one-click next-chapter logging, 7-day reading activity chart, and New releases panel.",
      src: "/texture/chronicle-dark.webp",
      alt: "Chronicle dark theme Home view showing the featured Light Novel spotlight, one-click chapter logging button, weekly activity bar chart, and new releases panel",
      status: "Available",
    },
    {
      id: "light",
      mode: "light",
      title: "Home — Light theme",
      caption:
        "Light-mode rendering of the same Home view using shared surface tokens, preserving identical contrast, spotlight controls, weekly activity bars, and sidebar navigation.",
      src: "/texture/chronicle-light.webp",
      alt: "Chronicle light theme Home view showing the same featured Light Novel spotlight, one-click chapter logging button, weekly activity bar chart, and new releases panel",
      status: "Available",
    },
  ],
  problem:
    "Following Anime, Manhwa, Donghua, and Light Novels across separate websites scatters reading positions, update checks, ratings, and hosted chapters. Naive scrapers either time out inside serverless limits, trigger duplicate notifications when delivery fails, or silently overwrite a reader's actual chapter count.",
  solution:
    "Chronicle centralizes tracking and hosted novel reading behind one account-scoped Next.js and MongoDB application. Remote scraped progress is stored separately from user-controlled progress, scheduled checks run inside an explicit time and concurrency budget with host cooldowns, and novel chapters upload directly to private Cloudflare R2 storage with server verification before publication.",
  featureGroups: [
    {
      title: "Library & media tracking",
      items: [
        "Track Anime, Manhwa, Donghua, and Light Novels with status, ratings (0–10), notes, fractional chapters, and quick +1 logging",
        "Home spotlight with pause/shuffle rotation, recently active queue, and weekly active-days chart",
        "Dedicated Droppedyard with a revisit queue, bulk edits/deletes, and JSON library import/export",
      ],
    },
    {
      title: "Hosted novel reading room",
      items: [
        "Admin upload flow for ordered TXT/Markdown chapters (up to 3 MiB each, 10,000 max) or full-book splitting (up to 50 MiB)",
        "Reader settings covering nine fonts, spacing, width, brightness, four themes, five tints, alignment, continuous/paged modes, and focus mode",
        "Opening a novel chapter links and advances library progress without lowering a previously saved higher chapter",
      ],
    },
    {
      title: "Scheduled release detection",
      items: [
        "Direct Cheerio scraping for active Manhwa and Donghua tracker URLs with optional authenticated proxy fallback",
        "Dedicated Updates inbox displaying exact unread deltas, bulk catch-up, and per-run tracker error diagnostics",
        "Cron history log recording scan counters, deferred entries, failures, and delivery state per channel",
      ],
    },
    {
      title: "Discovery & organization",
      items: [
        "Unified omnisearch powered by AniList GraphQL and MangaDex with cached cover proxying and MyAnimeList fallback",
        "Curated 3D fanned-poster shelves with custom shelf tags and atomic membership updates",
        "Analytics view aggregating format/status breakdowns, ratings, progress totals, and recent activity",
      ],
    },
  ],
  stack: {
    frontend: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript 5",
      "Zustand",
      "CSS custom properties",
      "lucide-react",
      "animejs",
      "Kotlin Android WebView",
    ],
    backend: [
      "Next.js Route Handlers",
      "proxy.ts CORS allowlist",
      "MongoDB + Mongoose 8",
      "JWT httpOnly cookies",
      "bcryptjs",
      "Zod 4 validation",
      "Cheerio 1.2 scraper",
      "AWS SDK S3 (R2 presigner)",
    ],
    integrations: [
      "Cloudflare R2 (private objects)",
      "AniList & MangaDex APIs",
      "MyAnimeList cover fallback",
      "Firebase Cloud Messaging",
      "Telegram Bot API",
      "Resend transactional email",
      "Upstash Redis (optional rate limit)",
      "Vitest & Playwright CI",
    ],
  },
  architecture: [
    "Browser or Kotlin Android WebView",
    "Next.js App Router UI & Route Handlers",
    "proxy.ts origin CORS allowlist & preflight",
    "Auth/ownership guards (JWT httpOnly cookies)",
    "Domain services under lib/services/* & lib/novels/*",
    "MongoDB via Mongoose (user_id scoped records)",
    "Private Cloudflare R2 bucket for novel chapters & covers",
    "Bounded cron check -> Firebase FCM & Telegram delivery",
  ],
  backendLayers: [
    {
      title: "API Routes (app/api/*)",
      body: "Auth, profile, media, search, covers, shelves, analytics, novels, presigned uploads, push devices, and cron endpoints.",
    },
    {
      title: "CORS Proxy & Guards",
      body: "proxy.ts enforces exact APP_ORIGIN allowlists while route guards verify signed JWT claims and resource ownership.",
    },
    {
      title: "Domain Services (lib/services/*)",
      body: "Query/mutation logic, analytics aggregation, bulk import deduplication, bounded cron queues, and notification state.",
    },
    {
      title: "Scraper & Transport",
      body: "Direct Cheerio HTML parsing with timeout/retry helpers, safe server fetch checks, and optional authenticated proxy fallback.",
    },
    {
      title: "Novel Storage (lib/novels/storage/*)",
      body: "Stable key construction, short-lived R2 presigned PUT URLs, conditional creates, and pre-publish object verification.",
    },
    {
      title: "Models (lib/models/*)",
      body: "Mongoose schemas and indexes for users, media items, shelves, progress activity, push devices, cron history, and novels.",
    },
  ],
  pipelineDetails: [
    {
      title: "Bounded selection",
      value: "200 entries / 50 users",
      body: "Each /api/cron/checkChapters run selects up to 200 active Manhwa or Donghua items across at most 50 users, ordered by least-recent attempt and check timestamps for fair rotation.",
    },
    {
      title: "Time budget",
      value: "50s default / 60s max",
      body: "Clamps CRON_TIME_BUDGET_MS to 10–55s (default 50s) and reserves 6s for alert delivery. External schedulers with a 30s HTTP limit configure 24s so partial runs finish cleanly.",
    },
    {
      title: "Concurrency & cooldown",
      value: "6 workers (max 8)",
      body: "Runs up to 2 retries per entry, batches scrape writes in chunks of 25, and applies a 10-minute host cooldown when a source triggers repeated transient failures.",
    },
    {
      title: "Channel-aware delivery",
      value: "FCM + Telegram",
      body: "Tracks Telegram and Android push baselines independently via bulk updates, advancing a baseline only after its channel reports successful delivery.",
    },
  ],
  requestFlows: [
    {
      title: "Scheduled chapter check",
      items: [
        "Scheduler calls GET /api/cron/checkChapters with Bearer CRON_SECRET",
        "Handler verifies bearer header via SHA-256 timingSafeEqual",
        "Selects up to 200 eligible Manhwa/Donghua entries ordered for rotation",
        "Scrapes sources inside a bounded queue with abort deadlines and host cooldowns",
        "Updates latest_remote_progress and diagnostics without mutating progress_current",
        "Sends FCM and Telegram alerts; saves cron history and partial/deferred counts",
      ],
    },
    {
      title: "Novel upload to private R2",
      items: [
        "Admin submits novel metadata and ordered TXT/Markdown chapters or book split",
        "Server validates roles, file types, sizes, and prepares non-overwriting R2 keys",
        "Browser uploads chapter files directly to R2 via presigned PUT URLs",
        "Conditional header (If-None-Match: *) prevents overwriting existing objects",
        "Completion endpoint verifies every uploaded object exists in R2",
        "Catalogue and chapter records publish to MongoDB only after verification succeeds",
      ],
    },
  ],
  architectureNotes: [
    {
      title: "Safe progress contract",
      body: "Media items separate latest_remote_progress from user-owned progress_current (including fractional chapters like 10.5). Hosted novel reading only records chapter-open events without scroll telemetry, and opening an earlier chapter never lowers a higher saved count.",
    },
    {
      title: "Private R2 novel storage",
      body: "Novel chapter text lives in private Cloudflare R2 objects rather than public static assets. Uploads use admin-authorized prepare/presign/complete actions with conditional creates and bucket CORS restricted to exact site origins.",
    },
    {
      title: "Android shell & release flow",
      body: "android-app/ wraps the responsive Chronicle site in a Kotlin WebView with persistent sessions, offline error handling, runtime notification permissions, and Firebase Cloud Messaging. Tagging a v* release triggers GitHub Actions to build, sign, hash (SHA-256), and publish chronicle.apk; /downloads/chronicle.apk redirects via 307 to the latest release.",
    },
  ],
  challenges: [
    {
      title: "Preserving user-owned progress",
      body: "Automated scrapers and novel chapter opens must never regress or silently advance where a reader actually is. Separating remote discovery state from personal progress prevents surprising jumps.",
    },
    {
      title: "Surviving blocked or slow sources",
      body: "Serverless timeouts and HTTP 403/Cloudflare challenges break naive cron jobs. Combining abort budgets, fair timestamp rotation, per-host cooldowns, and an optional authenticated proxy keeps scheduled runs predictable.",
    },
    {
      title: "Direct-to-R2 conditional uploads",
      body: "Publishing up to 10,000 chapters cannot pass through serverless request bodies. Presigned browser PUTs with If-None-Match: * and server-side verification avoid timeouts and accidental overwrites.",
    },
    {
      title: "Web and Android parity",
      body: "Maintaining a second native UI would duplicate complex tracking and reader views. Sharing the responsive web interface inside a hardened Kotlin WebView keeps Chrome and Android features synchronized.",
    },
  ],
  securityDecisions: [
    "All user-owned reads, writes, bulk operations, exports, and analytics are scoped by user_id.",
    "Browser sessions use signed JWT httpOnly cookies verified by route guards and server session helpers.",
    "proxy.ts restricts credentialed CORS requests to exact APP_ORIGIN allowlist entries.",
    "CRON_SECRET is required in production and verified using SHA-256 digests with crypto.timingSafeEqual.",
    "External scraping and cover proxy fetches enforce safe-fetch validation, timeouts, and abort propagation.",
    "Novel upload routes are admin-only and validate content types, size caps, chapter order, and object keys.",
    "Private chapter objects stay non-public in Cloudflare R2 with conditional non-overwriting PUTs.",
    "One-time email verification and password reset tokens are stored hashed and excluded from responses and logs.",
    "Optional Upstash Redis rate limiting supports serverless deployments with process-local fallback.",
    "Android signing keys, keystore.properties, and google-services.json stay ignored in Git and injected via CI secrets.",
    "CI runs Prettier, TypeScript, ESLint, Vitest coverage, production build, and Playwright E2E against mongo:7.",
  ],
  lessons: [
    "Designing cron pipelines around explicit time budgets and partial-success contracts rather than assuming every item completes in one run.",
    "Treating remote scraped state and user-owned progress as separate fields with distinct update rules.",
    "Advancing notification baselines per delivery channel so a failed push does not drop a retry.",
    "Using presigned conditional object uploads with server verification to handle large multi-chapter imports safely.",
    "Keeping a thin native Kotlin shell focused on session persistence, offline states, permissions, and push alerts while sharing one responsive UI.",
    "Validating security boundaries independently across route auth, SSRF guards, CORS allowlists, and R2 bucket policies.",
    "Maintaining reproducible CI with Vitest unit tests, Playwright journeys, Docker Compose, and automated signed Android releases.",
  ],
};
