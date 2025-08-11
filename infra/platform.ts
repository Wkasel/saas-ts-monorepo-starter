/**
 * Main SaaS platform application
 */
export function platform() {
  return new sst.aws.Nextjs("platform", {
    path: "./apps/platform",
    domain: {
      name: $app.stage === "production" ? "app.yourdomain.com" : `${$app.stage}-app.yourdomain.com`,
      redirects: $app.stage === "production" ? ["yourdomain.com", "www.yourdomain.com"] : undefined,
    },
    environment: {
      NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL!,
      NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      NEXT_PUBLIC_APP_URL: $app.stage === "production" ? "https://app.yourdomain.com" : `https://${$app.stage}-app.yourdomain.com`,
    },
  });
}