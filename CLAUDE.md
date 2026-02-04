# Hotel Website - Technical Documentation

## Project Overview
Production-ready hotel website built with Next.js, focusing on SEO optimization, performance, and luxury aesthetic inspired by Villas Kamezí.

---

## Tech Stack

### Core Framework
- **Next.js 14+** with App Router
  - Automatic static optimization (letting Next.js decide which pages to statically generate)
  - Server Components by default
  - File-based routing system

- **TypeScript**
  - Full type safety across the project
  - Better IDE support and refactoring capabilities

- **React 18+**
  - Modern React features including Server Components
  - Client Components where interactivity is needed

### Styling & UI
- **Tailwind CSS**
  - Utility-first CSS framework
  - Custom configuration for hotel brand colors
  - Responsive design utilities

- **shadcn/ui**
  - Pre-built, customizable component library
  - Components copied into project (full ownership)
  - Built on Radix UI primitives
  - Includes: Navigation Menu, Button, Card, Carousel, Dialog, Tabs, etc.

- **Lucide React**
  - Icon library (installed with shadcn/ui)
  - Consistent, modern icons

### Image Optimization
- **next/image**
  - Automatic format selection (AVIF, WebP)
  - Lazy loading by default
  - Blur placeholders for better UX
  - Responsive image sizes
  - Served via Vercel Image Optimization CDN

### SEO & Metadata
- **Next.js Metadata API**
  - Page-specific metadata exports
  - Open Graph and Twitter Card support

- **robots.ts & sitemap.ts**
  - Dynamic generation for crawler optimization
  - Automatic sitemap updates

---

## Architecture Decisions

### Static Optimization Strategy
**Decision**: Use Next.js automatic static optimization instead of full static export (`output: 'export'`)

**Rationale**:
- Enables full next/image optimization (automatic format conversion, lazy loading)
- Allows flexibility to add Server Components and API routes later
- Better image performance without manual optimization tools
- Pages that can be statically generated will be automatically optimized at build time
- No compromise on performance while maintaining flexibility

### Component Strategy
**Decision**: Use shadcn/ui for UI components

**Rationale**:
- Components are copied into project (not a dependency)
- Full customization capability
- Built on accessibility-first Radix UI primitives
- TypeScript support out of the box
- Consistent with modern Next.js patterns

### Design System
**Decision**: Minimalist luxury aesthetic inspired by Villas Kamezí

**Key Design Principles**:
- White/light color palette
- Generous whitespace for content hierarchy
- Hero-scale imagery with auto-rotating carousels
- Modular card-based content sections
- Visual navigation with submenu previews
- Prominent booking CTAs throughout

---

## Deployment Strategy

### Hosting Platform
- **Vercel** (official Next.js platform)
  - Automatic Next.js detection and optimization
  - Global CDN for assets and images
  - Automatic deployments on git push
  - Image Optimization CDN included
  - Edge Network for fast global delivery

### Build Process
1. `npm run build` - Next.js optimizes pages automatically
2. Vercel deploys to global CDN
3. Images served via Vercel Image Optimization
4. AVIF/WebP formats automatically served to supporting browsers

---

## Site Structure

### Pages
1. **Home** (`/`) - Scroll-down landing page with hero carousel, room previews, amenities
2. **Rooms** (`/rooms`) - Room listings with filters, individual room detail pages
3. **Amenities** (`/amenities`) - Hotel facilities (wellness, dining, activities)
4. **Gallery** (`/gallery`) - Lightbox photo gallery with categories
5. **About** (`/about`) - Hotel story and philosophy
6. **Location** (`/location`) - Map integration and directions
7. **Contact** (`/contact`) - Contact information with inquiry form placeholder

### Component Structure
```
components/
├── ui/              # shadcn/ui components
│   ├── button.tsx
│   ├── card.tsx
│   ├── navigation-menu.tsx
│   ├── carousel.tsx
│   ├── dialog.tsx
│   └── ...
├── layout/
│   ├── header.tsx   # Main navigation
│   └── footer.tsx   # Site footer
└── sections/        # Page sections (hero, room-preview, etc.)
```

---

## Current Dependencies

### Production
- `next` - React framework
- `react`, `react-dom` - React library
- `typescript` - Type safety
- `tailwindcss` - Styling framework
- `lucide-react` - Icons
- `class-variance-authority` - Component variants
- `clsx`, `tailwind-merge` - Utility functions

### Development
- `@types/node`, `@types/react`, `@types/react-dom` - TypeScript definitions
- `postcss`, `autoprefixer` - CSS processing
- `shadcn/ui` CLI - Component installation tool

---

## Future Enhancements & Dependencies

### Phase 2: Interactive Features
- **Image Gallery**: `yet-another-react-lightbox` or `photoswipe`
  - Lightbox functionality for gallery
  - Zoom, thumbnails, keyboard navigation

- **Carousel**: `embla-carousel-react`
  - Hero image rotations
  - Auto-play with 8-second intervals

- **Animations**: `framer-motion`
  - Smooth page transitions
  - Scroll-triggered animations

### Phase 3: Forms & Contact
- **react-hook-form** - Form state management
- **zod** - Schema validation
- **Resend** or **SendGrid** - Email service for contact forms

### Phase 4: Advanced Features
- **i18n**: `next-intl` - Multi-language support
- **CMS**: Contentful, Sanity, or Strapi - Content management
- **Booking System**: Custom API or third-party (Beds24, Cloudbeds)
- **Analytics**: Vercel Analytics, Google Analytics
- **Maps**: Google Maps embed or Mapbox

---

## Configuration Files

### next.config.ts
```typescript
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
}
```

### tailwind.config.ts
- Custom hotel brand colors (white/light palette)
- Typography configuration
- Spacing and breakpoint customization

### components.json (shadcn/ui)
- Component path: `@/components/ui`
- CSS variables for theming
- Tailwind base color configuration

---

## Design References

### Primary Inspiration
**Villas Kamezí** (https://www.villaskamezi.com/)
- Minimalist luxury aesthetic
- White/light color palette
- Hero-scale background imagery with auto-rotation
- Modular card-based sections
- Visual submenu previews
- Prominent booking CTAs
- Generous whitespace

### Secondary References
- **Alpen Tesitin** (https://www.alpentesitin.it/en) - Lightbox gallery, fixed navigation
- **Hotel Johannis** (https://www.johannis.it/en) - Progressive scrolling, card layouts

---

## Development Workflow

### Local Development
```bash
npm run dev          # Start development server (http://localhost:3000)
npm run build        # Build for production
npm run start        # Run production build locally
npm run lint         # Run ESLint
```

### Adding shadcn/ui Components
```bash
pnpm dlx shadcn@latest add [component-name]
```

### Git Workflow
1. Create feature branch
2. Make changes
3. Commit with descriptive messages
4. Push to GitHub
5. Vercel automatically deploys preview

---

## Code Documentation Standards

### Inline Documentation Requirements
**Important**: All future code changes and new features must include:

1. **File-level Comments**
   - Brief description at the top of each file explaining its purpose
   - Note any dependencies or integration points

2. **Function/Component Documentation**
   - JSDoc-style comments for complex functions and components
   - Describe parameters, return values, and side effects
   - Include usage examples for reusable components

3. **Inline Explanations**
   - Comment non-obvious logic or business rules
   - Explain "why" not just "what" for complex implementations
   - Note any workarounds or temporary solutions

---

## Performance Goals
- Lighthouse Performance Score > 90
- First Contentful Paint < 1.5s
- Largest Contentful Paint < 2.5s
- Cumulative Layout Shift < 0.1
- All images optimized with next/image
- Mobile-first responsive design

---

## SEO Strategy
- Unique meta titles and descriptions for each page
- robots.txt for crawler guidance
- Sitemap.xml for search engines
- Open Graph tags for social sharing
- Semantic HTML structure
- Alt text for all images

---

## Notes
- Starting with static content only, no forms or booking integration
- User has logo ready
- Color scheme to be finalized collaboratively
- Placeholder content initially, real content to be added iteratively
- **All future code changes must include inline documentation** (see Code Documentation Standards section)
