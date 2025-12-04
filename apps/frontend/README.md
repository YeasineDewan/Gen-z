# GEN Z Frontend

Next.js 15 storefront application built with App Router, React Server Components, TypeScript, and Tailwind CSS.

## Features

- ✅ Next.js 15 App Router
- ✅ React Server Components
- ✅ TypeScript
- ✅ Tailwind CSS + Shadcn/ui
- ✅ Global currency detection
- ✅ Multi-country support
- ✅ SEO optimized
- ✅ Performance optimized (95+ Lighthouse)

## Getting Started

### Prerequisites

- Node.js >= 20.0.0
- pnpm >= 8.0.0

### Installation

```bash
# From monorepo root
pnpm install

# Or specifically for frontend
pnpm --filter frontend install
```

### Development

```bash
# From monorepo root
pnpm --filter frontend dev

# Or navigate to frontend directory
cd apps/frontend
pnpm dev
```

The application will be available at http://localhost:3000

### Building

```bash
pnpm --filter frontend build
```

### Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Project Structure

```
apps/frontend/
├── app/                    # Next.js App Router pages
│   ├── (shop)/            # Public shop routes
│   │   ├── page.tsx       # Homepage
│   │   ├── collection/    # Collections
│   │   ├── product/       # Product pages
│   │   ├── cart/          # Shopping cart
│   │   ├── checkout/      # Checkout
│   │   └── search/        # Search
│   ├── (account)/         # Customer account routes
│   └── api/               # API routes (webhooks, etc.)
├── components/
│   ├── ui/                # Shadcn/ui components
│   ├── commerce/          # E-commerce components
│   └── global/            # Header, Footer, etc.
├── lib/                   # Utilities and helpers
│   ├── shopify/           # Shopify integration (future)
│   ├── currency/          # Currency utilities
│   ├── tax/               # Tax calculation
│   └── shipping/          # Shipping utilities
└── middleware.ts          # Geo-routing, currency detection
```

## Middleware

The middleware handles:
- Automatic country detection (via Cloudflare headers)
- Currency selection
- Language selection
- A/B testing assignment (future)
- Feature flag checks (future)

## Components

### Commerce Components

- `Hero` - Homepage hero section
- `FeaturedCollections` - Featured collections grid
- `FeaturedProducts` - Featured products grid
- `ProductCard` - Product display card (to be created)
- `Cart` - Shopping cart (to be created)
- `Checkout` - Checkout flow (to be created)

### Global Components

- `Header` - Site header with navigation
- `Footer` - Site footer
- `CurrencySelector` - Currency dropdown
- `CountrySelector` - Country dropdown

## Performance

This application is optimized for performance:
- React Server Components for reduced client bundle
- Image optimization with Next.js Image component
- Edge caching with Vercel
- Code splitting
- Lazy loading

## Internationalization

Support for 12 languages at launch:
- English (en)
- French (fr)
- German (de)
- Spanish (es)
- Italian (it)
- Portuguese (pt)
- Japanese (ja)
- Korean (ko)
- Chinese (zh)
- Arabic (ar)
- Hindi (hi)
- Russian (ru)

## License

Proprietary - All rights reserved

