import { autosecureCaseStudy } from "./autosecureCaseStudy";

export const projects = [
  {
    id: 1,
    slug: "autosecure",
    index: "01",
    title: autosecureCaseStudy.title,
    subtitle: "Multi-Tenant Insurance Operations & Compliance SaaS",
    category: "B2B SaaS · Web & Android",
    status: "Live",
    liveLabel: "Live site",
    summary:
      "Multi-tenant SaaS platform for insurance agencies managing policy lifecycles, driving licenses, client KYC documents, renewals, billing quotas, and audit logs across web and Android.",
    outcome:
      "Replaces scattered spreadsheets and messaging threads with tenant-isolated workspaces, automated renewal tracking, and role-based access control.",
    stack: [
      "Next.js App Router",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Cloudflare R2",
      "Recharts",
      "Capacitor",
    ],
    highlights: [
      "Multi-tenant organization workspaces with backend-enforced tenant filters and RBAC",
      "Subscription plans with billing-period policy and upload quotas, seats, and Razorpay verification",
      "Policy and license document storage in Cloudflare R2 using stable object keys",
      "Web cookie + CSRF authentication alongside Bearer-token auth for the Capacitor Android app",
    ],
    image: "/texture/dashboard.webp",
    imageAlt:
      "AutoSecure operations dashboard showing renewal counters, completion rate, masked financial totals, and MFA security guardrails",
    caseStudy: "autosecure",
    links: {
      github: null,
      live: autosecureCaseStudy.liveUrl,
    },
  },
  {
    id: 2,
    slug: "chronicle",
    index: "02",
    title: "Chronicle",
    subtitle: "Self-Hosted Media Tracker, Novel Reader & Android App",
    category: "Full-Stack · Android",
    status: "Live",
    liveLabel: "Live site",
    summary:
      "Self-hosted library and novel reading room for Anime, Manhwa, Donghua, and Light Novels pairing a Next.js App Router web app, private Cloudflare R2 chapter storage, and a Kotlin Android shell with persistent sessions and Firebase push alerts.",
    outcome:
      "Unifies manual progress tracking, bounded scheduled update checks, hosted novel reading, and delivery-aware alerts without overwriting user-controlled progress.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Zustand",
      "MongoDB",
      "Cloudflare R2",
      "Cheerio",
      "Firebase FCM",
      "Kotlin",
    ],
    highlights: [
      "Library workflows for quick +1 logging, fractional chapters, ratings, notes, 3D shelves, Droppedyard, analytics, and JSON import/export",
      "Bounded cron pipeline (200 entries / 50 users max) with Cheerio scraping, proxy fallback, host cooldowns, and fair timestamp rotation",
      "Hosted novel reader with customizable typography/themes and admin-only presigned R2 uploads verified before publish",
      "Kotlin Android WebView wrapper with persistent sessions, offline recovery, FCM push alerts, and automated GitHub release APKs",
    ],
    image: "/texture/chronicle-dark.webp",
    imageAlt:
      "Chronicle dark theme Home view showing the featured Light Novel spotlight, one-click chapter logging button, weekly activity bar chart, and new releases panel",
    secondaryImage: "/texture/chronicle-light.webp",
    secondaryImageAlt:
      "Chronicle light theme Home view showing the same featured Light Novel spotlight, one-click chapter logging button, weekly activity bar chart, and new releases panel",
    caseStudy: "chronicle",
    links: {
      github: "https://github.com/VortexDevX/Chronicle",
      live: "https://chroniclex.vercel.app/",
    },
  },
  {
    id: 3,
    slug: "shadowcore",
    index: "03",
    title: "ShadowCore",
    subtitle: "Real-Time Discord Dashboard & Bot Manager",
    category: "Real-Time · Backend",
    status: "Source",
    liveLabel: "Source only",
    summary:
      "Discord management dashboard running Express REST APIs and Discord.js v14 in a single Node.js process with live Socket.IO updates.",
    outcome:
      "Consolidates bot runtime execution, REST endpoints, and live activity streams in one deployable process with role-checked admin controls.",
    stack: [
      "Next.js 16",
      "Node.js",
      "Express",
      "Socket.IO",
      "Discord.js v14",
      "Passport OAuth2",
      "MongoDB",
    ],
    highlights: [
      "Express REST API and Discord.js v14 co-located in one runtime to avoid separate IPC coordination",
      "Socket.IO streams guild activity, gateway status, and operational logs to the dashboard",
      "Backend-enforced Discord OAuth2 authentication and role-checked API routes",
      "Audit timeline covering moderation actions, role changes, and guild configuration updates",
    ],
    image: "/texture/shadowcore.webp",
    imageAlt:
      "ShadowCore Discord management dashboard showing online member metrics, gateway status, moderation actions, and activity log panel",
    caseStudy: null,
    links: {
      github: "https://github.com/VortexDevX/ShadowCore",
      live: null,
    },
  },
  {
    id: 4,
    slug: "luxora",
    index: "04",
    title: "Luxora",
    subtitle: "Multi-Role Full-Stack E-Commerce Platform",
    category: "Full-Stack · E-Commerce",
    status: "Source",
    liveLabel: "Source only",
    summary:
      "Full-stack e-commerce platform with separate shopper, vendor, and admin surfaces on a shared Express and MongoDB backend, handling catalog workflows, orders, promotions, Cloudinary media, and transactional email.",
    outcome:
      "Keeps vendor catalog operations, shopper checkout, and admin controls cleanly separated across role-scoped API domains and state slices.",
    stack: [
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "MongoDB",
      "Cloudinary",
      "Brevo SMTP",
    ],
    highlights: [
      "Three distinct role surfaces for shoppers, vendors, and admins with dedicated Redux Toolkit slices",
      "Modular Express and MongoDB REST APIs covering catalogs, orders, promotions, and sponsored listings",
      "Media upload pipeline streaming product imagery to Cloudinary CDN via Multer buffers",
      "Transactional order and admin notification emails sent via Brevo SMTP templates",
    ],
    image: "/texture/luxora.webp",
    imageAlt:
      "Luxora e-commerce catalog page featuring category, price, and rating filters alongside product cards",
    caseStudy: null,
    links: {
      github: "https://github.com/VortexDevX/E-Commerce",
      live: null,
    },
  },
  {
    id: 5,
    slug: "valorant-circuit",
    index: "05",
    title: "Valorant Circuit",
    subtitle: "Tournament Bracket & Match State Controller",
    category: "Web App · Tournament Platform",
    status: "Live",
    liveLabel: "Live site",
    summary:
      "Tournament management platform built for organizing brackets, match progression, map vetoes, standings, and public event views with validated server-side state transitions.",
    outcome:
      "Enforces bracket rules, map veto sequencing, and score validation so event organizers can publish consistent match state.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "MongoDB",
      "Zod",
      "Jose",
      "Vercel",
    ],
    highlights: [
      "Bracket state engine handling BYE slots and automatic winner advancement",
      "Map veto workflow with controlled turn progression and validation",
      "Score validation rejecting ties and impossible match endings",
      "Public read models serving event, team, match, and bracket views",
    ],
    image: "/texture/valo-circuit.webp",
    imageAlt:
      "Valorant Circuit tournament board displaying upcoming match cards, picked maps, and attacker or defender sides",
    caseStudy: null,
    links: {
      github: "https://github.com/VortexDevX/valorant-circuit",
      live: "https://valorant-circuit.vercel.app",
    },
  },
];
