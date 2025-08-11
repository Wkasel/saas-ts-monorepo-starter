#!/bin/sh
# Simulates the CI environment locally by building the Dockerfile.ci.
# If this script completes successfully, the image was built, meaning build, lint, and test passed.

echo "Attempting to build CI simulation image (my-monorepo-ci-check)..."
echo "This will run build, lint, and test steps defined in infra/docker/Dockerfile.ci."
echo "If any step fails, this script will exit with an error."

docker build -t my-monorepo-ci-check -f infra/docker/Dockerfile.ci .

EXIT_CODE=$?

if [ $EXIT_CODE -eq 0 ]; then
  echo "CI simulation Docker image built successfully! All checks passed."
else
  echo "CI simulation Docker image build failed. Check output for errors."
fi

exit $EXIT_CODE 