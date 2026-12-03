# May Beach Hotel website

## Project

- The site uses the Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui. Vercel is the deployment target. Use Next.js image optimization for site photography.
- The homepage is the primary entry point. The current design baseline is the “Stillness & Splendor” landing page from `41e06c7`. Its navigation and booking controls include placeholders for future iterations.
- Use the live reservation engine when wiring booking links. Keep rates, availability, and payments on the reservation site. [May Beach Hotel reservations](https://mayhotel.reserve-online.net/)
- Verify room names, facilities, and contact details against the hotel's published information. Use approved images for specific rooms and keep image sources documented.
- The hotel approved reuse of its WebHotelier room and pool photos. The optimized files are available in `d6e8617`. [Published property information](https://mayhotel.reserve-online.net/about)

## Design and code

- Use warm cream `#f5f0eb` for backgrounds, dark brown `#2c2420` for text, muted brown `#8a7968` for secondary details, and gold `#c4a87c` for accents. Check contrast when using the lighter colors for text.
- Keep the restrained typography, generous spacing, and warm photography. Treat Villas Kamezí as a reference for mood and spacing. [Design reference](https://www.villaskamezi.com/)
- Reuse components from `components/ui` and layouts from `components/layout`. For motion, use CSS and the existing `tw-animate-css` utilities. Keep content readable before hydration and honor reduced-motion preferences.
- Add comments where they explain a file's purpose or a non-obvious decision. Use JSDoc for complex functions.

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
