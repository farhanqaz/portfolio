# BRIEF — Personal Portfolio Website (Next.js)

Build a modern, production-quality single-page portfolio for **Muhammad Farhan Hidayat**
(GitHub: `farhanqaz`, LinkedIn: `muhammad-farhan-hidayat-25a09026b`).

All content below is REAL data scraped from the owner's GitHub. Use it verbatim — do NOT invent
employers, job titles, employers' dates, degrees, or certifications. No fake testimonials, no fake
metrics, no lorem ipsum. If a field is unknown, omit that section entirely.

Stack already installed (do not change versions, do not install new packages unless strictly needed):
- Next.js 16.4.5 (App Router), React 19.3, TypeScript 5, Tailwind CSS v4 (`@tailwindcss/turbopack`)
- No UI kit, no framer-motion, no lucide. Use inline SVG icons and CSS animations only.

## Owner facts

- Name: Muhammad Farhan Hidayat
- Handle: farhanqaz
- Bio (from GitHub): "Hi Lets Connect"
- Location: Magelang, Indonesia (border of Yogyakarta)
- Education: Program Studi Rekayasa Keamanan Siber (Cyber Security Engineering), D4, Semester 1. NIM 2626214026.
- Role positioning: Cyber-security student who also ships real on-chain products (Stellar/Soroban + Solana).
- GitHub: joined 2021-08-24 · 10 public repos · 93 commit contributions in 2026 · followers 4
- Links: GitHub https://github.com/farhanqaz · LinkedIn https://www.linkedin.com/in/muhammad-farhan-hidayat-25a09026b/

## Projects (exact data)

1. **RoundChain** — TypeScript + Rust (Soroban) + CSS
   - Description: Trustless arisan (ROSCA) on Stellar Soroban — APAC hackathon MVP
   - Live: https://round-chain.vercel.app · Repo: https://github.com/farhanqaz/RoundChain · ⭐1
   - Highlights: on-chain rotating savings circles with collateral escrow (USDC locked at join),
     fair payout order via Fisher-Yates shuffle on Soroban PRNG, auto-start when circle is full,
     permissionless slashing on missed contributions, persistent on-chain trust score gating entry,
     configurable platform fee (default 1%, max 5%) read via `get_fee_config`.
   - Built for APAC Stellar Hackathon (Rise In × Stellar Development Foundation), Local Finance &
     Real World Access track.
   - Languages breakdown: TypeScript 198,885 bytes · Rust 55,567 · CSS 20,523

2. **DegenBroom** — TypeScript + CSS
   - Description: Sweep empty Solana token accounts and reclaim rent SOL
   - Live: https://degen-broom.vercel.app · Repo: https://github.com/farhanqaz/DegenBroom · ⭐1
   - Highlights: scans both the classic SPL Token program and Token-2022 in parallel, shows exactly how
     much SOL is locked before signing, closes up to 15 empty accounts per transaction, 6+ free RPC
     endpoints with automatic retry on rate limits, non-custodial (keys never leave the wallet),
     full fee breakdown shown before signing.
   - Languages breakdown: TypeScript 36,608 bytes · CSS 9,601

3. **stellar-timelock-savings** — TypeScript + Rust (Soroban)
   - Description: Soroban time-locked savings vault on Stellar testnet
   - Live: https://stellar-timelock-savings.vercel.app · Repo: https://github.com/farhanqaz/stellar-timelock-savings · ⭐1
   - Highlights: self-custodied savings vault, deposit with a custom unlock timestamp, time-gated
     withdrawal, up to 20 concurrent savings goals per user, on-chain `locked` / `withdraw` events for
     indexing, deployed on Stellar Mainnet contract
     `CBBAMKDRCAXZOLG4MWWSUN5VQVSOHDEVOBR2XYJIXKUUZT32JC5JMJ55` and Testnet
     `CBDKF3AXX3WA4N4GKCLGACG6L7JFTG7JJWQNXEASD63SCRLF2J7KRIUA`.

4. **authority-surface-ops-skill** — Shell (14,086 bytes)
   - Description: Live on-chain admin surface ops skill for Solana AI Kit — mint/freeze/metadata/upgrade
     authorities, multisig pre-sign, drift detection
   - Repo: https://github.com/farhanqaz/authority-surface-ops-skill

5. **Web-Galery** — PHP
   - A PHP web photo gallery. Repo: https://github.com/farhanqaz/Web-Galery · ⭐1

6. **nirvana-infinity** — TypeScript
   - Live: https://nirvana-infinity.vercel.app · Repo: https://github.com/farhanqaz/nirvana-infinity

## Skills to display (only these, grouped honestly)

- Languages: TypeScript, JavaScript, Rust, PHP, Python, Shell
- Frontend: Next.js (App Router), React 19, Tailwind CSS v4, HTML/CSS
- Blockchain: Stellar Soroban (Rust contracts), Solana (web3.js, SPL Token & Token-2022), wallet
  adapters (Phantom, Solflare), Vercel deployments
- Security / Cyber: network observation & enumeration CLI tooling, Wireshark/nmap labs, social
  engineering fundamentals (coursework: Rekayasa Sosial & Pengantar Keamanan Siber), on-chain
  authority/multisig ops
- Tooling: Git & GitHub, node/npm, Linux CLI, AI coding agents (OpenCode/Claude Code), Vercel

## Page structure (single page, sticky nav with anchor links)

1. `Hero` — name, one-line pitch, availability chip ("Open to internships & collabs"), CTA buttons
   (View Projects / GitHub / LinkedIn), subtle animated background (CSS grid + radial glow, no images).
2. `Stats` strip — 10 public repos · 93 commits (2026) · 4 live deployments · 5 languages.
3. `About` — 2 short paragraphs, honest: cyber-security student, self-taught builder shipping on-chain
   products, focus on verifiable trust and self-custody.
4. `Projects` — cards grid (featured: RoundChain and DegenBroom larger). Each card: name, tagline,
   tags, 2–4 bullets of highlights, live + repo links. Hover lift/glow.
5. `Skills` — grouped tags with category label.
6. `Education` — Rekayasa Keamanan Siber, D4, Semester 1, Magelang. Timeline style, single entry.
7. `Contact` — big CTA with GitHub and LinkedIn buttons, plus mailto placeholder that must be
   `hello@farhanqaz.dev` marked clearly as `// TODO: ganti email` in a code comment only (not visible text).
8. `Footer` — © 2026 Muhammad Farhan Hidayat, "Built with Next.js".

## Design direction

- Dark theme only: near-black background (`#08080b`), elevated cards (`#0f0f14`), 1px borders
  (`#1e1e26`), text `#e7e7ee` / muted `#8b8b9a`.
- Accent: emerald→cyan gradient (`#34d399` → `#22d3ee`) for text gradient and glow.
- Typography: use `next/font` with Google fonts **Inter** (body) + **JetBrains Mono** (labels/numbers).
  Monospace uppercase micro-labels with letter-spacing for section eyebrows (`01 — PROJECTS`).
- Generous whitespace, max-width 1120px container, rounded-2xl cards, 12px grid gaps.
- Subtle reveal-on-scroll via a small `useInView` IntersectionObserver hook (client component) —
  no animation libraries.
- Fully responsive: 1 column mobile, 2–3 columns desktop; nav collapses to a simple menu button.
- Accessibility: semantic landmarks, visible focus rings, `aria-label` on icon links, contrast ≥ 4.5:1.
- Metadata in `app/layout.tsx`: title "Muhammad Farhan Hidayat — Cyber Security & On-chain Builder",
  description, Open Graph, keywords.

## Implementation requirements

- `app/page.tsx` composes section components from `components/` (one file per section, plus
  `components/ui/` helpers if useful). Keep TypeScript strict-clean.
- Centralise content in `data/site.ts` (typed) so the owner can edit one file — projects array,
  skills groups, stats, links.
- Replace the default `app/globals.css` Tailwind setup: keep Tailwind v4 `@import "tailwindcss";` and
  add `@theme` tokens for the palette above. Delete default template styles/classes from `page.tsx`.
- No external images. Use CSS gradients/SVG only. Avatar = monogram "MF" in a gradient ring.
- Must pass `npm run build` with zero TypeScript and ESLint errors.
- Add a short `README.md` explaining how to run and where to edit content.

## Done criteria

- `npm run build` succeeds cleanly.
- Single page renders all sections above with real content, dark theme, no placeholder junk.
- Mobile and desktop layouts both look intentional.
