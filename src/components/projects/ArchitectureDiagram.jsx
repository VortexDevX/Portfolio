const DIAGRAMS = {
  autosecure: {
    ariaLabel:
      "AutoSecure architecture: Browser uses cookies and CSRF and Android WebView uses Bearer JWT to call the Express API under /api/v1, which connects to MongoDB, Cloudflare R2, Resend and Razorpay, and the Backup Scheduler.",
    mobileGroups: [
      {
        stage: "01 · Clients",
        items: [
          { title: "Browser", detail: "Next.js App Router · Cookie + CSRF" },
          {
            title: "Android WebView",
            detail: "Capacitor · Bearer JWT + refresh",
          },
        ],
      },
      {
        stage: "02 · API & Guards",
        accent: true,
        items: [
          {
            title: "Express API (/api/v1)",
            detail:
              "CORS · CSRF · RBAC · Feature & quota guards · Tenant filters",
          },
        ],
      },
      {
        stage: "03 · Data & Integrations",
        items: [
          { title: "MongoDB", detail: "Mongoose · organizationId scoped" },
          { title: "Cloudflare R2", detail: "Documents & backups (storage_key)" },
          { title: "Resend & Razorpay", detail: "Email & verified billing" },
          { title: "Backup scheduler", detail: "On-demand & scheduled archives" },
        ],
      },
    ],
  },
  chronicle: {
    ariaLabel:
      "Chronicle architecture: Browser and Kotlin Android WebView pass through proxy.ts CORS allowlist and JWT httpOnly guards into Next.js domain services, bounded cron checks, and presigned R2 uploads, backed by MongoDB, Firebase FCM, Telegram, Cheerio scraping, AniList/MangaDex, and private Cloudflare R2.",
    mobileGroups: [
      {
        stage: "01 · Clients",
        items: [
          { title: "Browser", detail: "Next.js 16 App Router · React 19" },
          {
            title: "Android WebView",
            detail: "Kotlin shell · Persistent session + FCM",
          },
        ],
      },
      {
        stage: "02 · Edge & Auth",
        accent: true,
        items: [
          {
            title: "proxy.ts & Route Guards",
            detail: "APP_ORIGIN CORS allowlist · JWT httpOnly cookies",
          },
        ],
      },
      {
        stage: "03 · Services & Jobs",
        items: [
          { title: "Domain services", detail: "lib/services/* · user_id scoped" },
          {
            title: "Bounded cron check",
            detail: "200 entries / 50 users · 50s budget",
          },
          {
            title: "Novel upload flow",
            detail: "Presigned PUT · If-None-Match: *",
          },
        ],
      },
      {
        stage: "04 · Storage & Delivery",
        items: [
          { title: "MongoDB", detail: "Mongoose 8 · Library & cron history" },
          { title: "FCM & Telegram", detail: "Per-channel delivery baselines" },
          {
            title: "Scrapers & Search",
            detail: "Cheerio (+ proxy) · AniList / MangaDex",
          },
          { title: "Cloudflare R2", detail: "Private chapters & cover images" },
        ],
      },
    ],
  },
};

function ArrowDefs({ prefix }) {
  return (
    <defs>
      <marker
        id={`${prefix}-arrow-blue`}
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#1E40AF" />
      </marker>
      <marker
        id={`${prefix}-arrow-ink`}
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#52524E" />
      </marker>
    </defs>
  );
}

function SvgNode({ x, y, w, h, title, subtitle, accent = false }) {
  const fill = accent ? "#EDF1FA" : "#FFFFFF";
  const stroke = accent ? "#1E40AF" : "#C7C3B8";
  const titleColor = accent ? "#1E3A8A" : "#141413";
  const cx = x + w / 2;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        fill={fill}
        stroke={stroke}
        strokeWidth={accent ? 1.5 : 1}
      />
      <text
        x={cx}
        y={y + h / 2 - 6}
        textAnchor="middle"
        fill={titleColor}
        style={{ fontSize: 13.5, fontWeight: 600 }}
        className="font-display"
      >
        {title}
      </text>
      <text
        x={cx}
        y={y + h / 2 + 13}
        textAnchor="middle"
        fill="#52524E"
        style={{ fontSize: 11.2 }}
        className="font-sans"
      >
        {subtitle}
      </text>
    </g>
  );
}

function SvgBadge({ x, y, text }) {
  const w = Math.max(88, text.length * 6.5 + 18);
  return (
    <g>
      <rect
        x={x - w / 2}
        y={y - 11}
        width={w}
        height={22}
        rx={11}
        fill="#F7F6F2"
        stroke="#E2DFD7"
      />
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        fill="#3C3C39"
        style={{ fontSize: 10.5, fontWeight: 500 }}
        className="font-mono"
      >
        {text}
      </text>
    </g>
  );
}

function AutoSecureSvg() {
  return (
    <svg
      viewBox="0 0 820 358"
      aria-hidden="true"
      className="hidden h-auto w-full md:block"
    >
      <ArrowDefs prefix="arch" />

      <path
        d="M 275 74 L 275 110 L 340 110 L 340 132"
        fill="none"
        stroke="#1E40AF"
        strokeWidth="1.5"
        markerEnd="url(#arch-arrow-blue)"
      />
      <path
        d="M 545 74 L 545 110 L 480 110 L 480 132"
        fill="none"
        stroke="#1E40AF"
        strokeWidth="1.5"
        markerEnd="url(#arch-arrow-blue)"
      />

      <SvgBadge x={218} y={102} text="Cookie + CSRF" />
      <SvgBadge x={602} y={102} text="Bearer JWT" />

      <path
        d="M 410 212 L 410 242 M 108 242 L 712 242"
        fill="none"
        stroke="#52524E"
        strokeWidth="1.25"
      />
      {[108, 309, 511, 712].map((cx) => (
        <path
          key={cx}
          d={`M ${cx} 242 L ${cx} 266`}
          fill="none"
          stroke="#52524E"
          strokeWidth="1.25"
          markerEnd="url(#arch-arrow-ink)"
        />
      ))}

      <SvgNode
        x={155}
        y={18}
        w={240}
        h={56}
        title="Browser"
        subtitle="Next.js App Router · web app"
      />
      <SvgNode
        x={425}
        y={18}
        w={240}
        h={56}
        title="Android WebView"
        subtitle="Capacitor · secure token bridge"
      />
      <SvgNode
        x={140}
        y={136}
        w={540}
        h={76}
        accent
        title="Express API (/api/v1)"
        subtitle="Auth · CSRF · RBAC · Feature & quota guards · Tenant filters · Presenters"
      />
      <SvgNode
        x={18}
        y={270}
        w={180}
        h={70}
        title="MongoDB"
        subtitle="Mongoose · orgId scoped"
      />
      <SvgNode
        x={219}
        y={270}
        w={180}
        h={70}
        title="Cloudflare R2"
        subtitle="Docs & backups · key-based"
      />
      <SvgNode
        x={421}
        y={270}
        w={180}
        h={70}
        title="Resend · Razorpay"
        subtitle="Email & verified billing"
      />
      <SvgNode
        x={622}
        y={270}
        w={180}
        h={70}
        title="Backup scheduler"
        subtitle="On-demand & scheduled"
      />
    </svg>
  );
}

function ChronicleSvg() {
  return (
    <svg
      viewBox="0 0 820 438"
      aria-hidden="true"
      className="hidden h-auto w-full md:block"
    >
      <ArrowDefs prefix="chron" />

      <path
        d="M 275 72 L 275 94 L 340 94 L 340 110"
        fill="none"
        stroke="#1E40AF"
        strokeWidth="1.5"
        markerEnd="url(#chron-arrow-blue)"
      />
      <path
        d="M 545 72 L 545 94 L 480 94 L 480 110"
        fill="none"
        stroke="#1E40AF"
        strokeWidth="1.5"
        markerEnd="url(#chron-arrow-blue)"
      />

      <path
        d="M 410 182 L 410 202 M 148 202 L 672 202"
        fill="none"
        stroke="#1E40AF"
        strokeWidth="1.3"
      />
      {[148, 410, 672].map((cx) => (
        <path
          key={cx}
          d={`M ${cx} 202 L ${cx} 222`}
          fill="none"
          stroke="#1E40AF"
          strokeWidth="1.3"
          markerEnd="url(#chron-arrow-blue)"
        />
      ))}

      <path
        d="M 148 294 L 148 320 L 108 320 L 108 346"
        fill="none"
        stroke="#52524E"
        strokeWidth="1.25"
        markerEnd="url(#chron-arrow-ink)"
      />
      <path
        d="M 410 294 L 410 320 L 309 320 L 309 346"
        fill="none"
        stroke="#52524E"
        strokeWidth="1.25"
        markerEnd="url(#chron-arrow-ink)"
      />
      <path
        d="M 410 320 L 511 320 L 511 346"
        fill="none"
        stroke="#52524E"
        strokeWidth="1.25"
        markerEnd="url(#chron-arrow-ink)"
      />
      <path
        d="M 672 294 L 672 320 L 712 320 L 712 346"
        fill="none"
        stroke="#52524E"
        strokeWidth="1.25"
        markerEnd="url(#chron-arrow-ink)"
      />

      <SvgNode
        x={155}
        y={16}
        w={240}
        h={56}
        title="Browser"
        subtitle="Next.js 16 App Router · React 19"
      />
      <SvgNode
        x={425}
        y={16}
        w={240}
        h={56}
        title="Android WebView"
        subtitle="Kotlin shell · FCM push alerts"
      />
      <SvgNode
        x={140}
        y={114}
        w={540}
        h={68}
        accent
        title="proxy.ts & Route Guards"
        subtitle="Exact APP_ORIGIN CORS allowlist · Signed JWT httpOnly cookies"
      />
      <SvgNode
        x={28}
        y={226}
        w={240}
        h={68}
        title="Domain services"
        subtitle="lib/services/* · user_id scoped"
      />
      <SvgNode
        x={290}
        y={226}
        w={240}
        h={68}
        title="Bounded cron check"
        subtitle="200 entries / 50 users · 50s cap"
      />
      <SvgNode
        x={552}
        y={226}
        w={240}
        h={68}
        title="Novel upload flow"
        subtitle="Presigned PUT · If-None-Match: *"
      />
      <SvgNode
        x={18}
        y={350}
        w={180}
        h={70}
        title="MongoDB"
        subtitle="Mongoose 8 · library & logs"
      />
      <SvgNode
        x={219}
        y={350}
        w={180}
        h={70}
        title="FCM · Telegram"
        subtitle="Per-channel alert baselines"
      />
      <SvgNode
        x={421}
        y={350}
        w={180}
        h={70}
        title="Cheerio · APIs"
        subtitle="Scrape + AniList / MangaDex"
      />
      <SvgNode
        x={622}
        y={350}
        w={180}
        h={70}
        title="Cloudflare R2"
        subtitle="Private chapters & covers"
      />
    </svg>
  );
}

function MobileArchitectureFlow({ groups }) {
  return (
    <div aria-hidden="true" className="space-y-3 md:hidden">
      {groups.map((group, groupIdx) => (
        <div key={group.stage}>
          <p className="mb-2 font-mono text-[11px] font-medium text-ink-muted">
            {group.stage}
          </p>
          <div className="space-y-2">
            {group.items.map((item) => (
              <div
                key={item.title}
                className={`rounded-xl border px-3.5 py-2.5 ${
                  group.accent
                    ? "border-accent bg-accent-soft"
                    : "border-line bg-canvas/50"
                }`}
              >
                <p
                  className={`font-display text-sm font-semibold ${
                    group.accent ? "text-accent-hover" : "text-ink"
                  }`}
                >
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-ink-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
          {groupIdx < groups.length - 1 && (
            <div className="flex justify-center pt-2">
              <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
                <path
                  d="M8 0 V14 M3 10 L8 15 L13 10"
                  stroke="#1E40AF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function ArchitectureDiagram({ variant }) {
  const spec = DIAGRAMS[variant];
  if (!spec) return null;

  return (
    <figure className="rounded-2xl bg-surface p-4 ring-1 ring-line sm:p-6">
      <div role="img" aria-label={spec.ariaLabel}>
        {variant === "autosecure" ? <AutoSecureSvg /> : <ChronicleSvg />}
        <MobileArchitectureFlow groups={spec.mobileGroups} />
      </div>
    </figure>
  );
}
