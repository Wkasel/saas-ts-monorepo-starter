#!/bin/sh
# Stops and removes all development services defined in docker-compose.yml.

echo "Stopping development services..."
docker-compose down

echo "Development services stopped." 