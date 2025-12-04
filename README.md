# GEN Z ® – Global Flagship Store

> **Enterprise E-commerce Architecture v1.0**  
> Scalable to $100M+ ARR | Built for 150+ Countries | 2025-2028

---

## 🏗️ Architecture Overview

This is a monorepo for the GEN Z global flagship store, built with enterprise-grade architecture designed to scale to $100M+ ARR across 150+ countries.

### Tech Stack

**Frontend:**
- Next.js 15 (App Router) + React Server Components
- TypeScript + Tailwind CSS + Shadcn/ui
- Zustand for client state management

**Backend:**
- Laravel 11 API (Octane + Swoole)
- MySQL 8 (PlanetScale/AWS Aurora)
- Redis (Valkey) for caching
- Meilisearch/Typesense for search

**Infrastructure:**
- Vercel (Frontend + Admin)
- Laravel Vapor / Render (Backend)
- Cloudflare CDN
- GitHub Actions CI/CD

---

## 📁 Monorepo Structure

```
genz-global/
├── apps/
│   ├── frontend/          # Next.js 15 Storefront
│   ├── admin/             # Next.js 15 Admin Dashboard
│   └── backend/           # Laravel 11 API
├── packages/
│   ├── ui/                # Shared UI components
│   ├── types/             # Shared TypeScript types
│   ├── eslint-config/     # Shared ESLint config
│   └── tsconfig/          # Shared TypeScript config
├── infrastructure/        # Docker, K8s, Terraform
└── docs/                  # Documentation & ADRs
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20.0.0
- pnpm >= 8.0.0
- PHP >= 8.2 (for Laravel backend)
- Composer
- MySQL 8.0+
- Redis

### Installation

1. **Clone and install dependencies:**
   ```bash
   pnpm install
   ```

2. **Set up environment variables:**
   ```bash
   cp apps/frontend/.env.example apps/frontend/.env.local
   cp apps/admin/.env.example apps/admin/.env.local
   cp apps/backend/.env.example apps/backend/.env
   ```

3. **Start development servers:**
   ```bash
   pnpm dev
   ```

   This will start:
   - Frontend: http://localhost:3000
   - Admin: http://localhost:3001
   - Backend API: http://localhost:8000

---

## 🌍 Global Features

- ✅ Automatic country & currency detection (Cloudflare Geo)
- ✅ 160+ currencies with live rates
- ✅ Per-country tax compliance (Avalara/TaxJar)
- ✅ Dynamic shipping zones & rates
- ✅ Multiple payment methods (Stripe, PayPal, Adyen, Klarna, etc.)
- ✅ Instant checkout (Shop Pay, Apple Pay, Google Pay)
- ✅ Multi-warehouse inventory
- ✅ Full i18n + RTL support (12 languages)
- ✅ PWA + Offline cart
- ✅ GDPR, CCPA, LGPD compliant

---

## 📝 Development

### Running Specific Apps

```bash
# Frontend only
pnpm --filter frontend dev

# Admin only
pnpm --filter admin dev

# Backend only
pnpm --filter backend dev
```

### Building

```bash
pnpm build
```

### Linting

```bash
pnpm lint
```

---

## 📚 Documentation

- [Architecture Decision Records](./docs/ARCHITECTURE-DECISION-RECORDS.md)
- [Frontend Documentation](./apps/frontend/README.md)
- [Backend API Documentation](./apps/backend/README.md)

---

## 🔒 Security

This project follows security best practices:
- Environment variables for all secrets
- HTTPS enforcement
- CSRF protection
- SQL injection prevention
- XSS protection
- Rate limiting

---

## 📄 License

Proprietary - All rights reserved © GEN Z 2025

---

**Built with ❤️ for global scale**

