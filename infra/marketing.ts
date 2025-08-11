/**
 * Marketing website
 */
export function marketing() {
  return new sst.aws.Nextjs("marketing", {
    path: "./apps/marketing-site",
    domain: {
      name: $app.stage === "production" ? "www.yourdomain.com" : `${$app.stage}.yourdomain.com`,
    },
    environment: {
      NEXT_PUBLIC_SITE_URL: $app.stage === "production" ? "https://www.yourdomain.com" : `https://${$app.stage}.yourdomain.com`,
    },
  });
}