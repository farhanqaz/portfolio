# Muhammad Farhan Hidayat — Portfolio

A single-page personal portfolio built with **Next.js 16 (App Router)**,
**React 19**, **TypeScript**, and **Tailwind CSS v4**. Dark theme only, no UI
kit or animation libraries — just inline SVG icons and CSS.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
```

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Where to edit content

**All copy lives in one file: [`data/site.ts`](./data/site.ts).** You don't
need to touch any component to change text.

| What you want to change        | Edit in `data/site.ts`                       |
| ------------------------------ | -------------------------------------------- |
| Name, handle, pitch, bio       | `site`                                        |
| Availability chip / email      | `site.availability`, `site.email`            |
| GitHub / LinkedIn links        | `site.links`                                  |
| Nav items                      | `navLinks`                                    |
| The stats strip                | `stats`                                       |
| About paragraphs               | `aboutParagraphs`                             |
| Projects (tags, bullets, links)| `projects`                                    |
| Skills groups                  | `skillGroups`                                 |
| Education entry                | `education`, `coursework`                     |

> **Note:** the contact email is a placeholder. Replace `site.email` in
> `data/site.ts` (there's a `// TODO: ganti email` comment marking it).

## Structure

```
app/
  layout.tsx        # fonts (Inter + JetBrains Mono), metadata, skip link
  page.tsx          # composes the sections
  globals.css       # Tailwind v4 import + @theme design tokens
components/
  Nav.tsx Hero.tsx Stats.tsx About.tsx Projects.tsx
  Skills.tsx Education.tsx Contact.tsx Footer.tsx
  ui/
    Icons.tsx         # inline SVG icons
    Reveal.tsx        # IntersectionObserver scroll reveal (client)
    SectionHeading.tsx
data/
  site.ts           # ← edit all content here
```

## Design tokens

Defined in `app/globals.css` under `@theme`:

- Background `#08080b`, surface `#0f0f14`, border `#1e1e26`
- Text `#e7e7ee`, muted `#8b8b9a`
- Accent gradient `#34d399` → `#22d3ee`

## Accessibility & motion

- Semantic landmarks, `aria-label`s on icon links, visible focus rings.
- Scroll reveals respect `prefers-reduced-motion` and degrade gracefully
  without JavaScript.
