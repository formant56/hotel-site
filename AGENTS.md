# May Beach Hotel website

## Project

- The site uses the Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui. Vercel is the deployment target. Use Next.js image optimization for site photography.
- The homepage is the primary entry point. The current design baseline is the “Stillness & Splendor” landing page from `41e06c7`. The other navigation routes are planned for future iterations.
- All booking buttons use the shared URL in `lib/booking.ts`. Keep rates, availability, and payments on the reservation site. [May Beach Hotel reservations](https://mayhotel.reserve-online.net/)
- Verify room names, facilities, and contact details against the hotel's published information. Use approved images for specific rooms and keep image sources documented.
- The hotel approved reuse of its WebHotelier room and pool photos. The optimized files are available in `d6e8617`. [Published property information](https://mayhotel.reserve-online.net/about)

## Hotel copy

- Use the [May Beach Hotel copy skill](.agents/skills/may-beach-hotel-copy/SKILL.md) whenever drafting or revising guest-facing website or presentation text, including search metadata. It uses `HotelInfo.docx` and the accompanying fact sheet to keep the writing accurate, warm, and concise.

## Design and code

- Use warm cream `#f5f0eb` for backgrounds, dark brown `#2c2420` for text, muted brown `#8a7968` for secondary details, and gold `#c4a87c` for accents. Check contrast when using the lighter colors for text.
- Keep the restrained typography, generous spacing, and warm photography. Treat Villas Kamezí as a reference for mood and spacing. [Design reference](https://www.villaskamezi.com/)
- Reuse components from `components/ui` and layouts from `components/layout`. For motion, use CSS and the existing `tw-animate-css` utilities. Keep content readable before hydration and honor reduced-motion preferences.

## Code quality

- After modifying JavaScript or TypeScript files, run:
  npx oxlint --deny-warnings --format=agent
- Resolve all lint violations introduced by your changes.
- Do not disable lint rules to bypass errors.
- Preserve the existing lint configuration unless explicitly
  asked to modify it.
- Run TypeScript type checking before completing a task.



## Commands

```bash
npm ci
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```

The development server defaults to `http://localhost:3000`. To add a shadcn/ui component, run `npx shadcn@latest add <component>` and review the generated files.

## Git and verification

- The default branch is `master`. Follow the project's feature and fix branch workflow and open pull requests for review. [GitHub repository](https://github.com/Formant56/hotel-site)
- For visible changes, verify the landing page at desktop and mobile widths. Check keyboard navigation, section links, the booking destination, and content with JavaScript unavailable.

## Custom Hooks
- `hooks/use-in-view.ts` - Intersection Observer for scroll animations

## Notes
- No booking integration yet (CTAs ready for future)
- Logo ready, color scheme finalized
- Using `tw-animate-css` for animations (no framer-motion)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
