# GEN Z Backend API

Laravel 11 API backend with Octane and Swoole for high performance.

## Architecture

This backend follows Domain-Driven Design (DDD) principles with the following domains:

- **Catalog**: Products, Collections, Variants, Inventory
- **Checkout**: Cart, Orders, Payments
- **Customer**: Authentication, Profiles, Addresses
- **Marketing**: Campaigns, Discounts, Email Marketing
- **Payment**: Payment processing integrations (Stripe, PayPal, Adyen)

## Tech Stack

- Laravel 11
- Laravel Octane + Swoole
- MySQL 8
- Redis (Valkey)
- Meilisearch/Typesense

## Getting Started

### Prerequisites

- PHP >= 8.2
- Composer
- MySQL 8.0+
- Redis

### Installation

1. Install dependencies:
   ```bash
   composer install
   ```

2. Copy environment file:
   ```bash
   cp .env.example .env
   ```

3. Generate application key:
   ```bash
   php artisan key:generate
   ```

4. Run migrations:
   ```bash
   php artisan migrate
   ```

5. Start Octane server:
   ```bash
   php artisan octane:start --server=swoole
   ```

## API Documentation

API documentation will be available at `/api/documentation` once implemented.

## Domain Structure

```
app/
├── Domains/
│   ├── Catalog/
│   ├── Checkout/
│   ├── Customer/
│   ├── Marketing/
│   └── Payment/
├── Http/Controllers/Api/v1/
├── Models/
├── Services/
└── Events/
```

