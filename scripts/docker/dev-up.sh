#!/bin/sh
# Starts all development services defined in docker-compose.yml in detached mode.

echo "Starting all development services..."
docker-compose up -d

echo "Development services started. Use 'pnpm run docker:dev:logs' to see logs or 'pnpm run docker:dev:down' to stop." 