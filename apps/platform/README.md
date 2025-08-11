# @app/platform

The main web application for the SaaS boilerplate, built with Next.js 15 and featuring authentication, dashboard, and user management.

## Overview

This is a modern Next.js application with:
- Authentication flow (login/signup)
- Protected dashboard
- User profile management
- Settings management
- Dark mode support
- Responsive design

## Features

- **Authentication**: Login and signup flows with protected routes
- **Dashboard**: Overview of user activity and metrics
- **Profile Management**: User profile editing and password management
- **Settings**: Notification preferences, privacy settings, and data management
- **Theme Support**: Light/dark mode with system preference detection

## Tech Stack

- Next.js 15 with App Router
- React 19
- TypeScript
- Tailwind CSS v4
- Supabase for authentication
- shadcn/ui components

## Getting Started

```bash
# Install dependencies
pnpm install

# Run development server (from monorepo root)
pnpm dev

# Or run this app specifically
pnpm --filter @app/platform dev
```

The app will be available at [http://localhost:4000](http://localhost:4000)

## Project Structure

```
src/
├── app/                  # Next.js app directory
│   ├── dashboard/       # Protected dashboard
│   ├── login/          # Authentication pages
│   ├── profile/        # User profile
│   ├── settings/       # App settings
│   └── layout.tsx      # Root layout
├── config/              # App configuration
├── core/                # Business logic
└── lib/                 # Utilities and helpers
```

## Environment Variables

Create a `.env.local` file with:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:4000
```

## Available Scripts

- `pnpm dev` - Start development server with Turbo
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run linting
- `pnpm test` - Run tests
- `pnpm test:e2e` - Run E2E tests with Playwright

## Key Pages

- `/` - Home page (redirects based on auth status)
- `/login` - Authentication page
- `/dashboard` - Main dashboard (protected)
- `/profile` - User profile management (protected)
- `/settings` - Application settings (protected)

## Customization

1. Update branding in `src/config/metadata.ts`
2. Modify navigation in `src/config/navigation.ts`
3. Customize theme colors in the shared UI package
4. Add new pages in the `src/app` directory

## Testing

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Test coverage
pnpm test:cov
```

## Deployment

This app is configured for deployment on Vercel:

```bash
pnpm build
```

See the [deployment documentation](https://nextjs.org/docs/deployment) for more details.