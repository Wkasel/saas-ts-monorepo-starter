// Re-export necessary items from Auth0 SDK
export * from '@auth0/nextjs-auth0';

// Placeholder for Auth0 configuration
// Ensure these are set in your environment variables for each Next.js app

const auth0Domain = process.env.AUTH0_DOMAIN;
const auth0ClientId = process.env.AUTH0_CLIENT_ID;
const auth0ClientSecret = process.env.AUTH0_CLIENT_SECRET;
const auth0Scope = process.env.AUTH0_SCOPE || 'openid profile email';
const auth0RedirectUri = process.env.AUTH0_REDIRECT_URI; // e.g., http://localhost:3000/api/auth/callback
const auth0PostLogoutRedirectUri = process.env.AUTH0_POST_LOGOUT_REDIRECT_URI; // e.g., http://localhost:3000
const auth0SessionCookieSecret = process.env.AUTH0_SESSION_COOKIE_SECRET; // A long, random string

// Optional: Add a function to check if core Auth0 env vars are set,
// similar to the Supabase one, to be called within Next.js apps if needed.
export const checkAuth0Config = () => {
  if (!auth0Domain) {
    console.warn(
      'Auth0 Domain is not set. Please set AUTH0_DOMAIN environment variable.',
    );
  }
  if (!auth0ClientId) {
    console.warn(
      'Auth0 Client ID is not set. Please set AUTH0_CLIENT_ID environment variable.',
    );
  }
  if (!auth0ClientSecret) {
    console.warn(
      'Auth0 Client Secret is not set. Please set AUTH0_CLIENT_SECRET environment variable.',
    );
  }
  if (!auth0SessionCookieSecret) {
    console.warn(
      'Auth0 Session Cookie Secret is not set. Please set AUTH0_SESSION_COOKIE_SECRET environment variable.',
    );
  }
  // Add more checks as needed
};

// This package will primarily be used by Next.js apps for their [auth].ts routes
// and for accessing session, user, etc., via SDK's hooks and functions.
