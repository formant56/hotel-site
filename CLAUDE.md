# Hotel Website

## Tech Stack
- **Next.js 14+** (App Router, auto static optimization)
- **TypeScript** + **Tailwind CSS** + **shadcn/ui**
- **Vercel** deployment with Image Optimization CDN

## Design Reference
**Primary**: [Villas Kamezí](https://www.villaskamezi.com/) - minimalist luxury, warm earth tones, generous whitespace

## Color Palette
- `#f5f0eb` - warm cream background
- `#2c2420` - dark brown text
- `#8a7968` - muted brown secondary
- `#c4a87c` - gold accent

## Pages
- `/` - Landing (scroll-down with hero, rooms preview, amenities, CTA)
- `/rooms`, `/amenities`, `/gallery`, `/about`, `/location`, `/contact`

## Commands
```bash
npm run dev      # localhost:3000
npm run build    # production build
pnpm dlx shadcn@latest add [component]
```

## Code Standards
- File-level comments explaining purpose
- JSDoc for complex functions
- Inline comments for non-obvious logic

## Custom Hooks
- `hooks/use-in-view.ts` - Intersection Observer for scroll animations

## Notes
- No booking integration yet (CTAs ready for future)
- Logo ready, color scheme finalized
- Using `tw-animate-css` for animations (no framer-motion)
