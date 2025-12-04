# Architecture Decision Records (ADRs)

This directory contains Architecture Decision Records for the GEN Z Global Flagship Store platform.

## What is an ADR?

An Architecture Decision Record is a document that captures an important architectural decision made along with its context and consequences.

## ADR Format

Each ADR follows this format:
1. **Status** - Proposed, Accepted, Rejected, Deprecated
2. **Context** - The issue motivating this decision
3. **Decision** - The change that we're proposing or have agreed to implement
4. **Consequences** - What becomes easier or more difficult to do because of this change

## ADRs

### ADR-001: Monorepo Structure

**Status:** Accepted

**Context:**
We need to manage multiple applications (frontend, admin, backend) and shared packages efficiently while maintaining code consistency and enabling code reuse.

**Decision:**
Use a monorepo structure with pnpm workspaces and Turbo for build orchestration.

**Consequences:**
- ✅ Easier code sharing between apps
- ✅ Consistent tooling and dependencies
- ✅ Faster CI/CD with Turbo caching
- ✅ Single source of truth for versions
- ⚠️ Requires careful dependency management
- ⚠️ Larger repository size

---

### ADR-002: Next.js 15 App Router

**Status:** Accepted

**Context:**
We need a modern, performant frontend framework that supports React Server Components, excellent SEO, and optimal performance metrics (95+ Lighthouse).

**Decision:**
Use Next.js 15 with App Router and React Server Components for the storefront and admin applications.

**Consequences:**
- ✅ Excellent performance out of the box
- ✅ Built-in SEO optimization
- ✅ Server-side rendering and static generation
- ✅ API routes for serverless functions
- ⚠️ Learning curve for App Router patterns
- ⚠️ Need to understand Server vs Client Components

---

### ADR-003: Laravel 11 with Octane + Swoole

**Status:** Accepted

**Context:**
We need a high-performance backend API that can handle millions of requests with low latency and high concurrency.

**Decision:**
Use Laravel 11 with Laravel Octane and Swoole for the backend API.

**Consequences:**
- ✅ 10-100x performance improvement over traditional PHP-FPM
- ✅ Long-lived application for better performance
- ✅ Lower memory usage per request
- ✅ Support for async operations
- ⚠️ Need to manage application state carefully
- ⚠️ Some Laravel features may not work with Octane

---

### ADR-004: Domain-Driven Design (DDD)

**Status:** Accepted

**Context:**
As the platform grows, we need clear boundaries between business domains to maintain code organization and enable team scalability.

**Decision:**
Organize backend code using Domain-Driven Design principles with clear domain boundaries.

**Consequences:**
- ✅ Clear separation of concerns
- ✅ Easier to understand and maintain
- ✅ Better testability
- ✅ Team scalability
- ⚠️ Initial setup complexity
- ⚠️ Need discipline to maintain boundaries

---

### ADR-005: Multi-Currency and Geo-Routing

**Status:** Accepted

**Context:**
We're building a global platform that needs to serve customers in 150+ countries with proper currency, tax, and shipping handling.

**Decision:**
Implement automatic geo-detection via Cloudflare headers and middleware, with support for 160+ currencies and per-country tax/shipping rules.

**Consequences:**
- ✅ Seamless global experience
- ✅ Automatic currency conversion
- ✅ Compliance with local tax laws
- ✅ Localized shipping options
- ⚠️ Complex tax/shipping logic
- ⚠️ Need to maintain currency exchange rates

---

## Template

When creating a new ADR, use this template:

```markdown
### ADR-XXX: [Title]

**Status:** Proposed

**Context:**
[Describe the issue or opportunity that motivates this decision]

**Decision:**
[State the architectural direction you have chosen]

**Consequences:**
- ✅ Positive consequences
- ⚠️ Negative consequences or trade-offs
```

