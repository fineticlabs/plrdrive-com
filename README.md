# PLR Drive

Premium PLR content marketplace for modern entrepreneurs. Ready-to-rebrand digital products.

**Live Site:** https://plrdrive.com

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              PLR DRIVE                                       │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐  │
│  │   PAGES     │    │ COMPONENTS  │    │    LIB      │    │   TYPES     │  │
│  │   (app/)    │───▶│             │───▶│             │───▶│             │  │
│  │             │    │  - Layout   │    │ - constants │    │ - Product   │  │
│  │  - Home     │    │  - UI       │    │ - utils     │    │ - Category  │  │
│  │  - Products │    │  - Product  │    │             │    │ - User      │  │
│  │  - Blog     │    │             │    │             │    │ - Cart      │  │
│  └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘  │
│         │                  │                  │                  │          │
│         ▼                  ▼                  ▼                  ▼          │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                         SHARED LAYER                                 │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐            │   │
│  │  │  hooks/  │  │  data/   │  │ public/  │  │ styles/  │            │   │
│  │  │          │  │          │  │          │  │          │            │   │
│  │  │ Custom   │  │ Mock     │  │ Images   │  │ Global   │            │   │
│  │  │ React    │  │ Data &   │  │ Logos    │  │ CSS &    │            │   │
│  │  │ Hooks    │  │ Static   │  │ Assets   │  │ Tailwind │            │   │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘            │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                            TECH STACK                                        │
│  Next.js 16 │ React 19 │ TypeScript │ Tailwind CSS v4 │ Cloudflare Pages   │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 16 | React framework with App Router, SSR/SSG |
| **React** | 19 | UI library |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 4.x | Utility-first styling |
| **Cloudflare Pages** | - | Hosting & CDN (planned) |

---

## Project Structure

```
plrdrive-com/
│
├── app/                    # Next.js App Router (pages & routing)
│   ├── layout.tsx         # Root layout (fonts, metadata)
│   ├── page.tsx           # Homepage
│   ├── globals.css        # Global styles + Tailwind theme
│   ├── sitemap.ts         # Auto-generated sitemap.xml
│   └── robots.ts          # Auto-generated robots.txt
│
├── components/            # React components
│   ├── layout/           # Layout components
│   │   ├── Header.tsx    # Site header with navigation
│   │   ├── Footer.tsx    # Site footer with links
│   │   └── index.ts      # Barrel export
│   ├── ui/               # Reusable UI primitives
│   │   ├── Button.tsx    # Button variants (primary, secondary, ghost)
│   │   ├── Card.tsx      # Card components (Product, Feature, etc.)
│   │   └── index.ts      # Barrel export
│   └── product/          # Product-specific components (future)
│
├── lib/                   # Utilities & configuration
│   ├── constants.ts      # Site config, nav links, categories
│   └── utils.ts          # Helper functions (cn, formatPrice, etc.)
│
├── types/                 # TypeScript type definitions
│   └── index.ts          # Product, User, Cart, Order types
│
├── hooks/                 # Custom React hooks
│   └── index.ts          # Placeholder for hooks
│
├── data/                  # Static & mock data
│   └── index.ts          # Mock products, testimonials
│
├── public/               # Static assets (served as-is)
│   └── images/
│       └── logo/         # Brand logos (SVG)
│
├── .github/              # Reference & documentation
│   ├── docs/             # Brand style guide, design references
│   └── .env.example      # Environment variables template
│
└── [Config files]        # Root configuration
    ├── next.config.ts    # Next.js configuration
    ├── tsconfig.json     # TypeScript + path aliases
    ├── eslint.config.mjs # ESLint rules
    ├── postcss.config.mjs# PostCSS (Tailwind)
    └── package.json      # Dependencies & scripts
```

---

## Component Architecture

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `ProductCard.tsx` |
| Hooks | camelCase with `use` prefix | `useCart.ts` |
| Utilities | camelCase | `formatPrice.ts` |
| Types | PascalCase | `Product`, `CartItem` |
| Constants | SCREAMING_SNAKE_CASE | `SITE_CONFIG` |

### Component Organization

```
components/
├── layout/          # Structural (Header, Footer, Sidebar)
├── ui/              # Primitives (Button, Card, Input, Modal)
├── product/         # Domain: Products (ProductCard, ProductGrid)
├── cart/            # Domain: Cart (CartItem, CartSummary)
├── blog/            # Domain: Blog (BlogCard, BlogList)
└── shared/          # Cross-domain (SearchBar, Pagination)
```

### Import Patterns

Use path aliases for clean imports:

```typescript
// Good - using aliases
import { Button } from "@/components/ui";
import { SITE_CONFIG } from "@/lib/constants";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";

// Avoid - relative paths
import { Button } from "../../../components/ui/Button";
```

---

## Development

### Prerequisites

- Node.js 18+
- npm or pnpm

### Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## Adding New Features

### Adding a New Page

1. Create file in `app/` directory:
   ```
   app/products/page.tsx      → /products
   app/blog/[slug]/page.tsx   → /blog/:slug
   ```

2. Update sitemap if needed (`app/sitemap.ts`)

### Adding a New Component

1. Determine category: `layout/`, `ui/`, or domain-specific
2. Create component file with TypeScript types
3. Export from barrel file (`index.ts`)

```typescript
// components/ui/Badge.tsx
interface BadgeProps {
  variant: "new" | "bestseller" | "premium";
  children: React.ReactNode;
}

export function Badge({ variant, children }: BadgeProps) {
  // ...
}

// components/ui/index.ts
export { Badge } from "./Badge";
```

### Adding a New Type

Add to `types/index.ts`:

```typescript
export interface NewType {
  id: string;
  // ...
}
```

### Adding a New Constant

Add to `lib/constants.ts`:

```typescript
export const NEW_CONSTANT = {
  // ...
} as const;
```

---

## Styling Guide

### Brand Colors

Defined in `app/globals.css` using Tailwind v4 `@theme`:

| Color | Variable | Hex | Usage |
|-------|----------|-----|-------|
| Navy | `brand-navy` | `#0F172A` | Primary, headers, text |
| Blue | `brand-blue` | `#3B82F6` | CTAs, links, accents |
| Emerald | `brand-emerald` | `#10B981` | Success, "New" badges |
| Amber | `brand-amber` | `#F59E0B` | Urgency, "Bestseller" |

### Using Colors

```tsx
<div className="bg-brand-navy text-white">
  <button className="bg-brand-blue hover:bg-blue-600">
    Click me
  </button>
</div>
```

### Utility Function

Use `cn()` for conditional classes:

```typescript
import { cn } from "@/lib/utils";

<div className={cn(
  "base-classes",
  isActive && "active-classes",
  variant === "large" && "large-classes"
)} />
```

---

## Extending the Project

### Adding Authentication

1. Install NextAuth.js: `npm install next-auth`
2. Create `app/api/auth/[...nextauth]/route.ts`
3. Add session provider to layout
4. Create `hooks/useAuth.ts`

### Adding a Database

1. Choose: Prisma + PostgreSQL, Drizzle + Turso, etc.
2. Add to `lib/db.ts`
3. Update types in `types/index.ts`
4. Create data fetching functions in `lib/` or `data/`

### Adding Payments (Stripe)

1. Install: `npm install stripe @stripe/stripe-js`
2. Add API routes: `app/api/checkout/route.ts`
3. Create checkout components
4. Add webhook handler

### Adding a CMS

1. Choose: Sanity, Contentful, Strapi, etc.
2. Create client in `lib/cms.ts`
3. Fetch data in page components or `data/`

---

## Deployment

### Cloudflare Pages (Recommended)

```bash
# Install Cloudflare adapter
npm install @cloudflare/next-on-pages

# Build
npm run build

# Deploy via Cloudflare dashboard or CLI
```

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

---

## Maintenance

### Regular Tasks

- [ ] Update dependencies monthly: `npm update`
- [ ] Check for security vulnerabilities: `npm audit`
- [ ] Review and update sitemap as pages are added
- [ ] Test on multiple browsers/devices

### Code Quality

- Run `npm run lint` before committing
- Use TypeScript strict mode (enabled)
- Follow component naming conventions
- Keep components small and focused

---

## Resources

- **Brand Guide:** `.github/docs/PLR-DRIVE-Brand-Style-Guide.md`
- **Design Reference:** `.github/docs/plr-drive-brand-demo.html`
- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind Docs:** https://tailwindcss.com/docs

---

## License

Private - All rights reserved.
