# Liquor Store App (Next.js + Postgres) — Starter

A production-ready liquor store web app: storefront + admin, PostgreSQL via Prisma, NextAuth auth, Stripe payments (test mode), age-gate, and one-click deploy to Render. Perfect for learning or launching a small store.

---

## ✨ Features

- **Storefront:** Home, Catalog (filters), Product pages, Cart, Checkout, Account
- **Admin:** Product CRUD, inventory, orders, promotions, basic analytics
- **Auth:** NextAuth (credentials) with roles (admin, staff, customer)
- **Payments:** Stripe (test mode) + webhook scaffold
- **DB/ORM:** PostgreSQL + Prisma (schema, migrations, seed)
- **UX/SEO:** Age gate, accessible components, metadata, sitemap/robots
- **Infra:** Docker/Compose for local, GitHub Actions CI, deploy to Render/Railway/Fly

---

## 🚀 Quick Start (Local)

### 0) Prerequisites
- **Node.js 20+**: https://nodejs.org  
- **pnpm**:  
  ```bash
  corepack enable
  corepack prepare pnpm@9.6.0 --activate
