export const autosecureCaseStudy = {
  eyebrow: "B2B SaaS Case Study",
  title: "AutoSecure",
  subtitle:
    "Multi-Tenant Insurance Operations & Compliance Platform",
  liveUrl: "https://autosecure.vxdev.in",
  repositoryLabel: "No public source repository",
  summary:
    "A multi-tenant SaaS platform built for managing insurance policies and licenses across multiple organizations with document storage, subscription quotas, audit logs, reminders, and role-based access control.",
  productSurfaces: [
    "Public website for support, authentication, and legal documents",
    "Organization dashboard for agency owners, admins, and users",
    "Super-admin console for platform operators",
    "Android mobile app built with Capacitor",
  ],
  stats: [
    { label: "Product type", value: "B2B SaaS" },
    { label: "Tenancy", value: "Multi-tenant" },
    { label: "Runtime", value: "Web + Android" },
    { label: "Source code", value: "Private" },
  ],
  media: [
    {
      title: "Public home",
      caption:
        "Public SaaS entry point with support links, authentication access, and published legal documents.",
      src: "/texture/home.webp",
      alt: "AutoSecure public landing page with support, authentication, and legal document links",
      status: "Available",
    },
    {
      title: "Dashboard overview",
      caption:
        "Renewal counters, organization activity, masked financial summaries, notifications, and security guardrails.",
      src: "/texture/dashboard.webp",
      alt: "AutoSecure operations dashboard showing renewal counters, completion rate, masked financial totals, and MFA guardrails",
      status: "Available",
    },
    {
      title: "Policy operations",
      caption:
        "Policy listing, creation, details, document upload, email attachments, and tenant-scoped record operations.",
      src: "/texture/policy.webp",
      alt: "AutoSecure policy operations interface displaying policy records, filters, and document actions",
      status: "Available",
    },
    {
      title: "Billing page",
      caption:
        "Plans, seats, current-period quotas, upload limits, add-ons, and server-side payment verification.",
      src: "/texture/billing.webp",
      alt: "AutoSecure billing view listing subscription plans, seat counts, and current-period usage quotas",
      status: "Available",
    },
    {
      title: "Super-admin console",
      caption:
        "Organizations, diagnostics, plans, feature gates, backups, and global platform settings.",
      src: "/texture/super-admin.webp",
      alt: "AutoSecure super-admin console for managing organizations, feature gates, backups, and settings",
      status: "Available",
    },
    {
      title: "Android app",
      caption:
        "Capacitor wrapper with native secure token storage, file save/share, network/app-state events, and back-button handling.",
      src: "/texture/android-app.webp",
      alt: "AutoSecure Android mobile application screen running inside the Capacitor wrapper",
      status: "Available",
    },
  ],
  problem:
    "Many insurance agencies manage policies, license records, renewals, documents, payments, and team access across spreadsheets, local folders, messaging apps, and email threads. That makes records difficult to search, renewal follow-ups easy to miss, documents harder to protect, editable identifiers fragile, team access hard to restrict, and backups inconsistent.",
  solution:
    "AutoSecure consolidates those workflows into one multi-tenant platform. Backend middleware and controllers enforce authentication, authorization, tenant isolation, feature access, file access, and sensitive operations while the frontend adapts the interface to each user's role and active organization.",
  featureGroups: [
    {
      title: "Insurance operations",
      items: [
        "Tenant-scoped policy and license lifecycle with create, edit, filter, detail, and delete flows",
        "Aadhaar, PAN, policy, and license document uploads with key-based retrieval",
        "Renewal counters, calendar/event data, reminders, and notifications",
      ],
    },
    {
      title: "SaaS platform layer",
      items: [
        "Multi-tenant organization workspaces with role-based access control",
        "Plans with billing-period policy and upload quotas",
        "Add-ons, extra seats, direct quota grants, and optional seat renewal",
      ],
    },
    {
      title: "Operator controls",
      items: [
        "Super-admin organization management and feature overrides",
        "Backup create, list, download, restore, delete, and settings workflows",
        "Site branding, maintenance, security, email, integration, and support settings",
      ],
    },
    {
      title: "Security and privacy",
      items: [
        "Tenant-scoped organization data access with role and feature gates",
        "CSRF-protected browser requests and Bearer-token mobile requests",
        "Stable storage keys, server-side payment verification, and audit logs",
      ],
    },
  ],
  stack: {
    frontend: [
      "Next.js App Router",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Axios API client",
      "React Hook Form",
      "Zod",
      "Framer Motion",
      "Recharts",
      "SWR",
      "Capacitor",
    ],
    backend: [
      "Node.js",
      "Express",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Cookie Auth",
      "Bearer Auth",
      "CSRF",
      "RBAC Middleware",
      "Subscription Guards",
      "Multer",
      "Helmet",
      "CORS",
      "Rate Limiting",
    ],
    integrations: [
      "Cloudflare R2",
      "Resend",
      "Razorpay",
      "PDFKit",
      "ExcelJS",
      "bcrypt",
      "TOTP/MFA",
    ],
  },
  architecture: [
    "Browser or Android WebView",
    "Next.js frontend",
    "Cookies + CSRF for web requests",
    "Bearer token from native bridge for mobile requests",
    "Express API under /api/v1",
    "MongoDB via Mongoose",
    "Cloudflare R2 for documents and backups",
    "Resend, Razorpay, and backup scheduler",
  ],
  backendLayers: [
    {
      title: "Routes",
      body: "Define API shape and middleware ordering.",
    },
    {
      title: "Middleware",
      body: "Auth, CSRF, rate limits, subscription guards, feature gates, permissions, and error handling.",
    },
    {
      title: "Controllers",
      body: "Parse requests, validate inputs, and orchestrate tenant-aware use cases.",
    },
    {
      title: "Services",
      body: "Hold reusable domain logic and external integrations.",
    },
    {
      title: "Models",
      body: "Mongoose schemas, indexes, hooks, encryption transforms, and safe JSON serialization.",
    },
    {
      title: "Presenters",
      body: "Shape API-safe responses and mask sensitive fields where required.",
    },
  ],
  requestFlows: [
    {
      title: "Web request",
      items: [
        "Browser sends auth cookies",
        "Frontend attaches CSRF token on unsafe methods",
        "Express validates CORS and CSRF",
        "Auth middleware resolves user and active organization",
        "Role, permission, feature, and subscription checks run",
        "Controller queries MongoDB with tenant filters",
      ],
    },
    {
      title: "Mobile request",
      items: [
        "Capacitor bridge stores and provides auth tokens",
        "Frontend sends Authorization: Bearer <token>",
        "CSRF is bypassed for Bearer-token mobile requests",
        "Backend resolves user and organization from JWT",
        "Frontend retries one 401 through the mobile refresh endpoint",
      ],
    },
  ],
  architectureNotes: [
    {
      title: "Storage architecture",
      body: "Policy and license documents live in Cloudflare R2. New file records store full object keys (storage_key or storagePrefix) so editable business identifiers like policy numbers do not break file access. Download, delete, and email attachment flows prefer key-based access and fall back to legacy paths only for older records.",
    },
    {
      title: "Billing architecture",
      body: "Plans define seats, policy creation quotas, upload quotas, export access, analytics access, and audit-log access. Razorpay order IDs are bound to server-side purchase payloads before verification so the client cannot alter plan IDs, seat quantities, quota types, or pack counts during verification.",
    },
    {
      title: "Backup architecture",
      body: "Backups run on demand or via scheduler. Backup filenames are validated against the generated filename pattern before download, restore, or delete operations. Backups are stored in Cloudflare R2 and managed through the super-admin console.",
    },
  ],
  challenges: [
    {
      title: "Multi-tenant isolation",
      body: "Tenant-scoped resources include organizationId, and backend controllers and middleware enforce organization-aware queries. Frontend checks guide UX, while backend checks remain authoritative.",
    },
    {
      title: "Mutable policy numbers",
      body: "New and migrated files use stable storage_key values so editing a policy number does not break document view, download, delete, or email attachment flows.",
    },
    {
      title: "Web and mobile auth",
      body: "Browser requests use cookies with CSRF protection, while mobile requests use Bearer tokens from the native bridge with a separate refresh path.",
    },
    {
      title: "Billing and payment safety",
      body: "Policy/upload quotas, add-ons, seats, renewals, admin grants, and Razorpay verification are enforced through server-side billing state.",
    },
  ],
  securityDecisions: [
    "Server-only environment variables are kept out of client bundles.",
    "Protected routes and backend validation guard sensitive operations.",
    "Backend authorization is authoritative; frontend role checks are UX only.",
    "Organization data access is scoped by tenant identifier.",
    "Browser requests require CSRF protection on unsafe methods.",
    "Mobile requests use Bearer tokens stored via native secure storage.",
    "Password hashes and sensitive auth fields are excluded from normal selection and JSON output.",
    "Selected PII fields are encrypted or masked in responses.",
    "File access goes through authenticated backend routes or signed R2 URLs.",
    "Backup filenames are validated before download, restore, or delete.",
    "Razorpay verification checks against server-side tracked order payloads.",
    "Feature gates protect license and email API endpoints.",
    "Audit logs record user, file, billing, backup, and organization actions.",
  ],
  lessons: [
    "Designing multi-tenant SaaS boundaries beyond single-tenant CRUD screens.",
    "Keeping backend authorization authoritative alongside role-aware frontend UX.",
    "Decoupling file storage keys from editable business identifiers.",
    "Supporting browser cookie auth and Android WebView Bearer auth in one codebase.",
    "Modeling subscription seats, quotas, renewals, add-ons, and operator overrides.",
    "Building operational tooling for backups, diagnostics, and audit traceability.",
    "Tracing attachment retrieval bugs across application logs and object storage paths.",
    "Hiding restricted features in the UI while enforcing gates on every backend endpoint.",
  ],
};
