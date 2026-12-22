# Vaibhav Patel — Portfolio

Personal software engineering portfolio for Vaibhav Patel ([vxdev.in](https://vxdev.in/)), presenting selected full-stack and Android projects, dedicated engineering case studies, experience, education, skills, resume PDF, and a server-backed contact form.

## Tech Stack

- **Next.js `16.2.10`** (App Router, statically generated project routes) and **React `19.2.4`**
- **Tailwind CSS `3.4.17`** with self-hosted variable fonts (`src/app/fonts/`)
- **Motion `15.0.3`** (`motion/react`) with `<MotionConfig reducedMotion="user">`
- **Lucide React `1.95.0`** for UI icons
- **Zustand `5.0.12`** (present in store for shared client state)
- **Resend HTTP API** via `POST /api/contact` for server-side contact email delivery
- **ESLint `9.39.5`** (`eslint-config-next`) and **Fallow `3.3.0`** for linting and dead-code analysis

## Routes

- `/` — Responsive single-architecture homepage (Hero, asymmetric Selected Work, About/Experience/Education/Recognition/Skills, Contact, Footer)
- `/projects/autosecure` — Full engineering case study (6-screen interactive gallery with portrait Android framing, architecture, dual web/mobile auth flows, storage, billing, security)
- `/projects/chronicle` — Full engineering case study (interactive Dark/Light theme comparison, bounded cron pipeline details, R2 presigned uploads, Kotlin Android shell, security & CI)
- `/projects/shadowcore`, `/projects/luxora`, `/projects/valorant-circuit` — Structured project pages with Prev/Next traversal across all five projects
- `POST /api/contact` — Server-side validated, rate-limited contact endpoint

## Local Development

```bash
npm install
npm run dev
```

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the Next.js development server     |
| `npm run lint`    | Run ESLint with `--max-warnings=0`       |
| `npm run build`   | Create a production build                |
| `npm run start`   | Serve the production build locally       |
| `npm run analyze` | Run Fallow dead-code analysis            |

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

| Variable                 | Scope       | Purpose                                                                               |
| ------------------------ | ----------- | ------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`         | Server-only | Resend API key used by `src/app/api/contact/route.js`                                 |
| `SENDER_EMAIL`           | Server-only | Verified sender address for outbound contact emails                                   |
| `CONTACT_RECEIVER_EMAIL` | Server-only | Destination inbox (falls back to `SENDER_EMAIL` when unset)                           |
| `NEXT_PUBLIC_SITE_URL`   | Public      | Allowed origin for `POST /api/contact` requests (defaults to request origin if unset) |

## Project Structure

```text
docs/                     Product brief and visual/interaction specification
public/                   Resume PDF, Open Graph image, favicon, WebP screenshots
src/app/                  App Router layout, homepage, /projects/[slug], fonts, contact API
src/components/           Shared responsive sections, header, footer, interactive previews
src/components/projects/  Case study views, screenshot gallery, traversal navigation
src/data/                 Project, experience, and case study data modules
src/hooks/                Contact form and utility hooks
src/store/                Zustand state store
```
