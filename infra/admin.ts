/**
 * Admin dashboard application
 */
export function admin() {
  return new sst.aws.Nextjs("admin", {
    path: "./apps/admin",
    domain: {
      name: $app.stage === "production" ? "admin.yourdomain.com" : `${$app.stage}-admin.yourdomain.com`,
    },
    environment: {
      NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL!,
      NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      NEXT_PUBLIC_SITE_URL: $app.stage === "production" ? "https://admin.yourdomain.com" : `https://${$app.stage}-admin.yourdomain.com`,
    },
  });
}