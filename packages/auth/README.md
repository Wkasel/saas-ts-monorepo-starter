# @app/auth

This package provides helpers and configurations for Auth0 authentication using `@auth0/nextjs-auth0`.

## Environment Variables

For applications using this package (specifically for setting up the Auth0Provider and API routes), the following environment variables need to be configured:

- `AUTH0_SECRET`: A long, random string used to encrypt the session cookie. Can also be `AUTH0_SESSION_COOKIE_SECRET`.
- `AUTH0_BASE_URL`: The base URL of your application (e.g., `http://localhost:3000` for local development of an app on port 3000).
- `AUTH0_ISSUER_BASE_URL`: Your Auth0 tenant domain (e.g., `https://your-tenant.auth0.com`).
- `AUTH0_CLIENT_ID`: Your Auth0 application's Client ID.
- `AUTH0_CLIENT_SECRET`: Your Auth0 application's Client Secret.
- `AUTH0_AUDIENCE`: (Optional) The unique identifier of the API you want to call from your application. Required if you are protecting an external API with Auth0.
- `AUTH0_SCOPE`: (Optional) The scopes to request during login. Defaults to `openid profile email` if not set. Additional scopes might include `offline_access` if refresh tokens are needed.

**Note on Redirect URIs:**
The `@auth0/nextjs-auth0` SDK typically derives the callback URL (e.g., `/api/auth/callback`) and post-logout redirect URI (e.g., `/`) from the `AUTH0_BASE_URL`. Ensure these fully formed URIs are added to the "Allowed Callback URLs" and "Allowed Logout URLs" in your Auth0 application settings.

Currently, there is an issue with TypeScript resolving the `@auth0/nextjs-auth0` module in this package, which is under investigation. The main export from this package is temporarily commented out.