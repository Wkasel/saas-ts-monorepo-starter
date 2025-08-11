# SaaS Boilerplate API Reference

This section contains the auto-generated API documentation for the SaaS Boilerplate platform.

## Overview

The API documentation is automatically generated from TypeScript source code using TypeDoc. It includes comprehensive information about:

- **Types and Interfaces** - Data structures used throughout the platform
- **Classes and Methods** - Available API endpoints and functionality  
- **Error Handling** - Error types and handling patterns
- **Validation Schemas** - Input/output validation rules

## Key Components

### Core APIs
- **Users API** - User management and authentication
- **Organizations API** - Multi-tenant organization handling
- **Projects API** - Resource organization and management
- **Analytics API** - Usage metrics and reporting

### Data Access Layer
- **Repositories** - Data access patterns with built-in validation
- **Services** - Business logic and complex operations
- **Schemas** - Zod validation schemas for type safety

### Error Management
- **Error Classes** - Structured error handling with proper types
- **Validation** - Runtime validation with detailed error messages
- **Middleware** - Request/response processing and error handling

## Generating Documentation

The API documentation is automatically generated when you run:

```bash
pnpm docs:generate-api
```

This will analyze the TypeScript code and create detailed documentation for all exported types, classes, and functions.
