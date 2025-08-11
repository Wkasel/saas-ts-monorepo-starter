#!/bin/sh
# Builds the base development Docker image.

echo "Building base development Docker image (naf-monorepo-dev)..."
docker-compose build base_dev_service

echo "Development image build process complete." 