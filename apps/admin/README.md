# @app/admin

Administrative dashboard for the SaaS boilerplate, providing analytics, user management, and system configuration.

## Overview

This is a Next.js 15 admin dashboard with:
- Analytics and reporting
- User management
- Organization management
- System configuration
- Real-time metrics
- Data export capabilities

## Features

- **Dashboard**: Overview of key metrics and recent activity
- **Analytics**: Detailed analytics with charts and reports
- **User Management**: View and manage platform users
- **Activity Monitoring**: Track user activity and system events
- **Settings**: Configure system-wide settings

## Tech Stack

- Next.js 15 with App Router
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui components
- Lucide React icons

## Getting Started

```bash
# Install dependencies
pnpm install

# Run development server (from monorepo root)
pnpm dev

# Or run this app specifically
pnpm --filter @app/admin dev
```

The admin panel will be available at [http://localhost:4003](http://localhost:4003)

## Project Structure

```
src/
├── app/                  # Next.js app directory
│   ├── analytics/       # Analytics page
│   ├── users/          # User management
│   ├── settings/       # Settings page
│   └── page.tsx        # Dashboard
├── components/          # React components
│   ├── admin-sidebar.tsx
│   └── dashboard-chart.tsx
└── config/              # Configuration
    └── metadata.ts
```

## Environment Variables

Create a `.env.local` file with:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000

# Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:4003
```

## Available Scripts

- `pnpm dev` - Start development server with Turbo
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run linting
- `pnpm test` - Run tests

## Key Pages

- `/` - Main dashboard with metrics overview
- `/analytics` - Detailed analytics and reports
- `/users` - User management interface
- `/settings` - System configuration

## Customization

1. Update branding in `src/config/metadata.ts`
2. Modify sidebar navigation in `src/components/admin-sidebar.tsx`
3. Add new pages in the `src/app` directory
4. Customize charts in `src/components/dashboard-chart.tsx`

## Security

This admin panel should be:
- Protected by authentication
- Limited to admin/owner roles only
- Served over HTTPS in production
- Implement proper RBAC (Role-Based Access Control)

## Deployment

This app is configured for deployment on Vercel:

```bash
pnpm build
```

Ensure proper environment variables are set in your deployment platform.