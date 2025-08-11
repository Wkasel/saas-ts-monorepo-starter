#!/bin/sh
# Tails the logs from all running development services.

echo "Tailing logs for development services (Ctrl+C to exit)..."
docker-compose logs -f 