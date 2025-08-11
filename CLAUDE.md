# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Architecture

This is a Turborepo monorepo for a SaaS boilerplate with the following structure:

### Apps
- `@app/admin` - Admin dashboard (port 4003)
- `@app/docs` - Documentation site powered by Nextra 3 alpha
- `@app/marketing-site` - Marketing website
- `@app/platform` - Main Next.js web application
- `@app/storybook` - Component development and documentation

### Packages
- `@app/ui` - Core React components and design system (shadcn/ui based)
- `@app/utils` - Shared React utilities
- `@app/tsconfig` - Shared TypeScript configurations
- `@app/api-client` - API client library
- `@app/auth` - Authentication utilities
- `@app/app-config` - Shared configuration and constants

## Essential Commands

### Development
- `pnpm dev` - Start all apps in development mode
- `pnpm storybook` - Run Storybook for component development

### Building & Testing
- `pnpm build` - Build all apps and packages
- `pnpm test` - Run all unit tests with Vitest
- `pnpm test:cov` - Run tests with coverage report
- `pnpm test:e2e` - Run end-to-end tests with Playwright
- `pnpm lint` - Lint all packages with Biome
- `pnpm lint:fix` - Lint and fix all packages

### Package Management
- `pnpm ui:add:component <component-name>` - Add shadcn/ui components to @app/ui package
- `pnpm turbo gen workspace` - Add new app or package to monorepo

### Docker Development (Optional)
- `pnpm docker:dev:build` - Build development Docker image
- `pnpm docker:dev:up` - Start all services in Docker
- `pnpm docker:dev:down` - Stop Docker services
- `pnpm docker:dev:logs` - View Docker logs
- `pnpm docker:dev:exec -- <command>` - Execute commands in Docker container

## Key Technical Details

### Package Manager
- Uses **pnpm** as the primary package manager
- Node.js as the runtime environment
- Use zsh shell when running commands

### Frameworks & Tools
- **Next.js 15** for React applications with Turbo Pack
- **Turborepo** for monorepo management and build caching
- **Biome** for linting and formatting (not ESLint/Prettier)
- **Vitest** for unit testing
- **Playwright** for end-to-end testing
- **TypeScript** throughout the entire codebase
- **Tailwind CSS v4** for styling
- **shadcn/ui** for UI components

### Port Assignments
- Admin app: 4003
- Platform app: (default Next.js port)
- Docs app: (default Next.js port)
- Marketing site: (default Next.js port)
- Storybook: (default Storybook port)

### Testing Strategy
- Unit tests: Vitest with React Testing Library
- E2E tests: Playwright
- Coverage reports available with `test:cov` commands
- Storybook for component testing and documentation

### Environment & Deployment
- Node.js >=18 required
- pnpm >=9.0.0 required
- Docker setup available for consistent development environment
- CI/CD via GitHub Actions
- SST v3 for AWS infrastructure (to be configured)
- Deployment targets: AWS (via SST), Vercel (optional), GitHub Pages (docs/storybook)

## Development Workflow

1. Use `pnpm install` to install dependencies
2. Run `pnpm dev` to start development servers
3. Add UI components with `pnpm ui:add:component <name>`
4. Run tests with `pnpm test` before committing
5. Use `pnpm lint:fix` to fix linting issues
6. Build with `pnpm build` to ensure everything compiles

## Important Notes

- All packages are 100% TypeScript
- Shared dependencies are managed through workspace protocol
- Turbo caching is configured for optimal build performance
- Biome handles both linting and formatting - do not use ESLint or Prettier
- Use the @app scope for all internal packages

# MCP Servers
## Figma Dev Mode MCP Rules
  - The Figma Dev Mode MCP Server provides an assets endpoint which can serve image and SVG assets
  - IMPORTANT: If the Figma Dev Mode MCP Server returns a localhost source for an image or an SVG, use that image or SVG source directly
  - IMPORTANT: DO NOT import/add new icon packages, all the assets should be in the Figma payload
  - IMPORTANT: do NOT use or create placeholders if a localhost source is provided
