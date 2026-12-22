# Portfolio Agent Instructions

## Package Manager

- Use npm and the committed `package-lock.json`: `npm install`, `npm run dev`.

## File-Scoped Commands

| Task               | Command                                       |
| ------------------ | --------------------------------------------- |
| Lint               | `npx eslint path/to/file.jsx --max-warnings=0` |
| Lint all           | `npm run lint`                                |
| Build              | `npm run build`                               |
| Dead-code analysis | `npm run analyze`                             |

## Engineering & Experience Guardrails

- Never print internal aesthetic, theme, or style names (such as "Swiss", "Dossier", "Atelier", "Brutalist", "Editorial", "Terminal", or "Minimal") anywhere in UI copy, navigation, headings, metadata, or CSS class names.
- Choose UI aesthetics, layouts, palettes, and typography based on the current task rather than treating any prior visual theme as permanent. Do not default to dark terminal/command-line aesthetics, fake boot/loading screens, custom dot cursors (`cursor: none`), or repetitive boxed card grids.
- Prioritize clear visual hierarchy and breathing room over text dumps: keep one dominant focal point per viewport, keep homepage/card copy short and scannable, and use progressive disclosure (dedicated project/case-study views for deep architecture, specs, and long lists).
- Make real use of the installed tech stack and well-justified libraries (for motion, transitions, icons, or purposeful interactive WebGL/3D) instead of shipping flat, static, plain-HTML-looking layouts or idle GPU scenes. When a design benefits from a library not yet installed, propose or add it intentionally rather than faking it weakly with bare CSS.
- Keep desktop and mobile surfaces responsive, readable, and touch-friendly (`>=44px` tap targets, `>=16px` mobile inputs, `min-h-[100dvh]`, zero horizontal overflow); avoid forcing heavy desktop WebGL effects onto mobile viewports.
- Support keyboard/focus accessibility, accessible color contrast, and `prefers-reduced-motion` across all views.
- When using WebGL/Three.js or animations, dispose geometries, materials, textures, listeners, and animation frames on unmount, cap DPR and effects for stable GPU/memory use, and handle context loss/fallbacks gracefully.
- Every portfolio claim, project link, technology, metric, and availability statement must be factual, current, and consistent with the codebase and `public/resume.tex`. Do not invent metrics, use placeholder URLs, or write hype/AI-cliché copy.
- Check `docs/portfolio-design-brief.md` before proposing or executing major UI redesigns so decisions reflect the real project inventory and user feedback.

## Contact and Secrets

- User-entered name, email, and message remain request data, not deployment configuration.
- `RESEND_API_KEY`, `SENDER_EMAIL`, and `CONTACT_RECEIVER_EMAIL` remain server-only; never expose them through client env vars or logs.
- Validate input, rate-limit, handle delivery failure honestly, and never show success before provider acceptance.

## Verification

- Run lint with zero warnings, build, and `npm run analyze` after structural changes.
- Browser-test desktop fine-pointer and mobile touch surfaces separately: navigation, project details/modal, contact success/failure, reduced motion, keyboard focus, console errors, performance, and horizontal overflow.
- Build success alone does not prove GPU rendering or live email delivery; state unverified live boundaries clearly.

## Git

- Only commit or push changes when explicitly requested.
- Before committing, inspect the exact diff and perform a secret scan.
- Write concise, direct commit messages that clearly describe what changed.
- Keep commit subjects natural and human-readable.
- Do not use conventional commit prefixes such as `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `perf:`, or `test:`.
- Avoid vague or generic messages such as `changes`, `updates`, `fix stuff`, or `AI changes`.

## Commit Attribution

- AI agents MUST NOT add `Co-Authored-By` trailers to commits.
- AI agents MUST NOT include their model name, agent name, vendor name, or other AI attribution in commit messages.
- All commits MUST use the user's existing Git author and committer identity.
- NEVER modify `user.name` or `user.email`.
- Do not add `Co-authored-by`, `Co-Authored-By`, or any equivalent attribution trailer unless explicitly requested by the user.
- Before committing, verify that the commit message contains no AI attribution trailer.

## Commit Message Style

- Write commit messages as a developer would naturally describe the change.
- Use a single concise subject line by default.
- Describe the primary user-facing or code-level change directly.
- Do not use conventional commit prefixes such as `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `perf:`, or `test:`.
- Do not automatically add bullet points, summaries, implementation details, or a commit body.
- Add a commit body only when the change is complex enough that the subject alone cannot reasonably explain it.
- Keep the subject specific, concise, and natural.
- Avoid vague, generic, robotic, or overly polished wording.
- Do not mention AI assistance, prompts, agents, models, or automated generation unless explicitly requested.
