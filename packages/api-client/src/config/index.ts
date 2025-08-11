/**
 * API Client Configuration
 *
 * Central configuration for the API client library.
 */

/**
 * API Routes configuration
 */
export const API_ROUTES = {
  // Auth routes
  AUTH: {
    SIGN_IN: '/auth/sign-in',
    SIGN_UP: '/auth/sign-up',
    SIGN_OUT: '/auth/sign-out',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
  },

  // User routes
  USERS: {
    BASE: '/users',
    BY_ID: (id: string) => `/users/${id}`,
    PROFILE: '/users/profile',
    PREFERENCES: '/users/preferences',
  },

  // Organization routes
  ORGANIZATIONS: {
    BASE: '/organizations',
    BY_ID: (id: string) => `/organizations/${id}`,
    BY_SLUG: (slug: string) => `/organizations/slug/${slug}`,
    MEMBERS: (id: string) => `/organizations/${id}/members`,
    SETTINGS: (id: string) => `/organizations/${id}/settings`,
  },

  // Project routes
  PROJECTS: {
    BASE: '/projects',
    BY_ID: (id: string) => `/projects/${id}`,
    ACTIVITIES: (id: string) => `/projects/${id}/activities`,
    TAGS: (id: string) => `/projects/${id}/tags`,
  },

  // Analytics routes
  ANALYTICS: {
    DASHBOARD: '/analytics/dashboard',
    PROJECTS: '/analytics/projects',
    USERS: '/analytics/users',
    EXPORT: '/analytics/export',
  },
} as const;

/**
 * Application-wide configuration constants
 */
export const APP_CONFIG = {
  // Pagination defaults
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,

  // File upload limits
  MAX_FILE_SIZE_DEFAULT: 50 * 1024 * 1024, // 50MB
  MAX_FILES_PER_UPLOAD: 10,
  ALLOWED_FILE_TYPES: [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'application/pdf',
  ],

  // Validation
  MIN_PASSWORD_LENGTH: 8,
  MAX_PASSWORD_LENGTH: 128,

  // Organization limits
  MAX_USERS_PER_ORG: {
    free: 5,
    starter: 25,
    professional: 100,
    enterprise: -1, // unlimited
  },

  MAX_PROJECTS_PER_ORG: {
    free: 10,
    starter: 50,
    professional: 200,
    enterprise: -1, // unlimited
  },

  // Currency formatting
  CURRENCY_LOCALE: 'en-US',
  CURRENCY_CODE: 'USD',

  // Date formatting
  DATE_FORMAT: 'YYYY-MM-DD',
  DATETIME_FORMAT: 'YYYY-MM-DD HH:mm:ss',

  // Session
  SESSION_TIMEOUT_MS: 30 * 60 * 1000, // 30 minutes
  SESSION_WARNING_MS: 5 * 60 * 1000, // 5 minutes before timeout

  // API
  API_TIMEOUT_MS: 30000, // 30 seconds
  API_RETRY_ATTEMPTS: 3,
  API_RETRY_DELAY_MS: 1000,
} as const;

/**
 * Feature flags
 */
export const FEATURES = {
  ANALYTICS: true,
  NOTIFICATIONS: true,
  AUDIT_LOGS: true,
  API_KEYS: true,
  WEBHOOKS: false,
  ADVANCED_PERMISSIONS: false,
  TWO_FACTOR_AUTH: false,
  SSO: false,
} as const;

/**
 * Cache configuration
 */
export const CACHE_CONFIG = {
  // Cache keys
  KEYS: {
    USER_PROFILE: 'user_profile',
    ORGANIZATION: 'organization',
    PROJECT_LIST: 'project_list',
    ANALYTICS: 'analytics',
  },

  // Cache TTL in seconds
  TTL: {
    SHORT: 60, // 1 minute
    MEDIUM: 300, // 5 minutes
    LONG: 3600, // 1 hour
    DAY: 86400, // 24 hours
  },
} as const;

/**
 * Environment-specific configuration
 */
export const getEnvironmentConfig = () => {
  const env = process.env.NODE_ENV || 'development';

  const configs = {
    development: {
      API_TIMEOUT: 60000,
      ENABLE_DEBUG_LOGGING: true,
      STRICT_VALIDATION: false,
      MOCK_EXTERNAL_SERVICES: true,
    },
    staging: {
      API_TIMEOUT: 30000,
      ENABLE_DEBUG_LOGGING: true,
      STRICT_VALIDATION: true,
      MOCK_EXTERNAL_SERVICES: false,
    },
    production: {
      API_TIMEOUT: 15000,
      ENABLE_DEBUG_LOGGING: false,
      STRICT_VALIDATION: true,
      MOCK_EXTERNAL_SERVICES: false,
    },
  };

  return configs[env as keyof typeof configs] || configs.development;
};

/**
 * Validation rules
 */
export const VALIDATION_RULES = {
  // String lengths
  NAME: {
    MIN: 1,
    MAX: 200,
  },
  DESCRIPTION: {
    MIN: 0,
    MAX: 1000,
  },
  SLUG: {
    MIN: 3,
    MAX: 50,
    PATTERN: /^[a-z0-9-]+$/,
  },

  // Email
  EMAIL: {
    PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    MAX: 254,
  },

  // Phone
  PHONE: {
    PATTERN: /^[\+]?[1-9][\d]{0,15}$/,
  },

  // Numbers
  PERCENTAGE: {
    MIN: 0,
    MAX: 100,
  },
  CURRENCY: {
    MIN: 0,
    MAX: 1000000000,
  },
} as const;

/**
 * Error messages
 */
export const ERROR_MESSAGES = {
  // Generic errors
  GENERIC: 'An unexpected error occurred',
  NETWORK: 'Network error. Please check your connection',
  TIMEOUT: 'Request timed out. Please try again',

  // Auth errors
  AUTH: {
    INVALID_CREDENTIALS: 'Invalid email or password',
    EMAIL_NOT_VERIFIED: 'Please verify your email address',
    SESSION_EXPIRED: 'Your session has expired. Please sign in again',
    UNAUTHORIZED: 'You are not authorized to perform this action',
    INSUFFICIENT_PERMISSIONS:
      'You do not have permission to access this resource',
  },

  // Validation errors
  VALIDATION: {
    REQUIRED: 'This field is required',
    INVALID_EMAIL: 'Please enter a valid email address',
    INVALID_URL: 'Please enter a valid URL',
    INVALID_PHONE: 'Please enter a valid phone number',
    MIN_LENGTH: (min: number) => `Must be at least ${min} characters`,
    MAX_LENGTH: (max: number) => `Must be no more than ${max} characters`,
    MIN_VALUE: (min: number) => `Must be at least ${min}`,
    MAX_VALUE: (max: number) => `Must be no more than ${max}`,
  },

  // Resource errors
  RESOURCE: {
    NOT_FOUND: 'Resource not found',
    ALREADY_EXISTS: 'Resource already exists',
    LIMIT_EXCEEDED: 'Resource limit exceeded',
    QUOTA_EXCEEDED: 'You have reached your plan limit',
  },
} as const;

/**
 * Default API client configuration
 */
export const DEFAULT_CONFIG = {
  environment: 'development' as const,
  timeout: 30000,
  retryAttempts: 3,
  retryDelay: 1000,
  enableDebugLogging: false,
};

/**
 * Validate API client configuration
 */
export const validateConfig = (config: any): boolean => {
  if (!config) return false;
  if (!config.supabaseUrl || !config.supabaseAnonKey) return false;
  return true;
};
