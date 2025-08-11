/**
 * Shared storage resources
 */
export function storage() {
  // S3 bucket for file uploads
  const bucket = new sst.aws.Bucket("uploads", {
    public: true,
    cors: {
      allowHeaders: ["*"],
      allowMethods: ["GET", "PUT", "POST", "DELETE", "HEAD"],
      allowOrigins: ["*"],
      maxAge: 3600,
    },
  });

  return { bucket };
}