/**
 * Documentation website
 */
export function docs() {
  return new sst.aws.Nextjs("docs", {
    path: "./apps/docs",
    domain: {
      name: $app.stage === "production" ? "docs.yourdomain.com" : `${$app.stage}-docs.yourdomain.com`,
    },
    environment: {
      NEXT_PUBLIC_SITE_URL: $app.stage === "production" ? "https://docs.yourdomain.com" : `https://${$app.stage}-docs.yourdomain.com`,
    },
  });
}