# 🚀 SaaS Boilerplate

![pnpm](https://img.shields.io/badge/pnpm-%23000000.svg?&logo=pnpm&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next-black?&logo=next.js&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-%23FF9900.svg?&logo=amazon-aws&logoColor=white)

A production-ready SaaS boilerplate featuring Next.js 15, Supabase, SST v3, and a shared pre-configured shadcn/ui package, powered by pnpm, Vitest, Playwright, Storybook, and Biome.

* [🌟 Features](#-features)
* [🚀 Quick Start](#-quick-start)
* [📦 What's Inside?](#-whats-inside)
* [🛠️ Useful Commands](#️-useful-commands)
* [🧰 Development Tools](#-development-tools)
* [🚀 Deployment](#-deployment)
* [🔗 Useful Links](#-useful-links)

## 🌟 Features

* 📦 **Monorepo Architecture** - Turborepo for efficient builds and caching
* ⚡ **Next.js 15** - Latest features with App Router and React Server Components
* 🔐 **Authentication Ready** - Supabase Auth with protected routes and session management
* 🎨 **Design System** - Pre-configured shadcn/ui with custom components
* 📚 **Documentation Site** - Nextra 3 for beautiful docs with TypeDoc integration
* 🧪 **Testing Suite** - Vitest for unit tests, Playwright for E2E
* 📖 **Component Library** - Storybook for isolated component development
* 🌿 **Code Quality** - Biome for fast linting and formatting
* 🚀 **Infrastructure as Code** - SST v3 for AWS deployment
* 📊 **API Client** - Type-safe API client with Zod validation
* 🔄 **CI/CD** - GitHub Actions with automated testing and deployment

## 🚀 Quick Start

```sh
# Clone the repository
git clone https://github.com/your-org/saas-boilerplate.git

# Navigate to the project directory
cd saas-boilerplate

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local

# Start development server
pnpm dev
```

### Add UI Components

```sh
pnpm ui:add:component <component-name>
```

> This works just like the add command in the `shadcn/ui` CLI. 🎨

## What's inside? 📦

```mermaid
graph TD
    A[Turborepo] --> B[Apps]
    A --> C[Packages]
    B --> D["@app/admin"]
    B --> E["@app/docs"]
    B --> F["@app/marketing-site"]
    B --> G["@app/platform"]
    B --> H["@app/storybook"]
    C --> I["@app/api-client"]
    C --> J["@app/app-config"]
    C --> K["@app/auth"]
    C --> L["@app/ui"]
    C --> M["@app/utils"]
    C --> N["@app/tsconfig"]
```

| App/Package | Description |
|-------------|-------------|
| **Apps** | |
| `@app/admin` | Admin dashboard with analytics and management tools 🏢 |
| `@app/docs` | Documentation site powered by [Nextra 3](https://nextra.site) 📖 |
| `@app/marketing-site` | Public-facing marketing website 🌟 |
| `@app/platform` | Main SaaS application with auth and dashboard 🌐 |
| `@app/storybook` | Component development and documentation 📚 |
| **Packages** | |
| `@app/api-client` | Type-safe API client with validation and error handling 🔌 |
| `@app/app-config` | Shared configuration and constants 🔧 |
| `@app/auth` | Authentication utilities and components 🔐 |
| `@app/ui` | Core React components and design system (shadcn/ui) 🎨 |
| `@app/utils` | Shared utilities and hooks 🛠️ |
| `@app/tsconfig` | Shared TypeScript configurations 🛡️ |

Each package and app is 100% [TypeScript](https://www.typescriptlang.org/). 💪

### Key Architecture Patterns

* **Repository Pattern** - Clean data access layer with validation
* **Service Layer** - Business logic separated from data access
* **Error Handling** - Centralized error management with custom error types
* **Middleware Pattern** - Request/response validation and transformation
* **Multi-tenant Ready** - Organization-based data isolation

### Utilities 🧰

This boilerplate includes:

* [TypeScript](https://www.typescriptlang.org/) for static type checking ✅
* [Biome](https://biomejs.dev/) for code linting and formatting 🌿
* [Vitest](https://vitest.dev/) for unit tests 🧪
* [Playwright](https://playwright.dev/) for end-to-end tests 🎭
* [Storybook](https://storybook.js.org/) for component development 📚
* [Supabase](https://supabase.com/) for auth and database 🔐
* [SST](https://sst.dev/) for AWS infrastructure 🏗️
* [Zod](https://zod.dev/) for runtime validation 🛡️

### Useful commands 🤖

* `pnpm build` - Build all apps and packages
* `pnpm dev` - Develop all apps and packages
* `pnpm test` - Run all tests with vitest
* `pnpm test:cov` - Run tests with coverage report
* `pnpm test:e2e` - Run end-to-end tests with playwright
* `pnpm lint` - Lint and format all packages
* `pnpm lint:fix` - Lint, format, and fix all packages
* `pnpm clean` - Clean up all `node_modules` and `dist` folders
* `pnpm ui:add:component` - Add a shadcn/ui component
* `pnpm storybook` - Run Storybook
* `pnpm docs:dev` - Run documentation site
* `pnpm docs:generate-api` - Generate API documentation

### Docker Development (Optional)

For consistent development environments:

```sh
# Build development image
pnpm docker:dev:build

# Start all services
pnpm docker:dev:up

# View logs
pnpm docker:dev:logs

# Stop services
pnpm docker:dev:down
```

## Environment Setup

Create a `.env.local` file in the root directory:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Database Setup

This boilerplate uses Supabase for the database. Schema includes:

* **Users** - Authentication and profile management
* **Organizations** - Multi-tenant support
* **Projects** - Resource organization
* **Audit Logs** - Activity tracking

Run migrations:

```sh
# Apply database migrations
supabase db push

# Generate TypeScript types
pnpm gen:types
```

## Deployment 🚀

### AWS with SST

Deploy to AWS using SST v3:

```sh
# Configure AWS credentials
aws configure

# Deploy to staging
pnpm sst deploy --stage staging

# Deploy to production
pnpm sst deploy --stage production
```

### Vercel (Alternative)

The Next.js apps can be deployed to Vercel without configuration.

### GitHub Pages

Storybook and documentation are automatically deployed to GitHub Pages via GitHub Actions.

## CI/CD Pipeline

GitHub Actions workflows include:

1. **CI** - Runs on every PR
   - Linting and formatting checks
   - Unit and E2E tests
   - Build verification

2. **Deploy** - Runs on main branch
   - Deploys to staging/production
   - Updates documentation

3. **Dependency Updates** - Automated with Dependabot

## Useful Links 🔗

### Documentation

* [Next.js Documentation](https://nextjs.org/docs)
* [Supabase Documentation](https://supabase.com/docs)
* [SST Documentation](https://docs.sst.dev/)
* [shadcn/ui Documentation](https://ui.shadcn.com/docs)
* [Turborepo Documentation](https://turbo.build/repo/docs)

### Tools

* [TypeScript](https://www.typescriptlang.org/docs/)
* [Biome](https://biomejs.dev/guides/getting-started/)
* [Vitest](https://vitest.dev/guide/)
* [Playwright](https://playwright.dev/docs/intro)
* [Storybook](https://storybook.js.org/docs)

## License

MIT