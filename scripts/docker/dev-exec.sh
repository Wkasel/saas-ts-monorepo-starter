#!/bin/sh
# Executes a given command inside a new, temporary development container.
# The container is removed after the command finishes.
# Useful for one-off tasks like whole-repo builds, lints, or tests using the dev environment.

if [ -z "$*" ]; then # Check if any arguments are passed
  echo "Usage: pnpm run docker:dev:exec -- <command_to_execute>"
  echo "Example: pnpm run docker:dev:exec -- pnpm run build --filter=@app/platform"
  echo "Example: pnpm run docker:dev:exec -- ls -la /app"
  exit 1
fi

echo "Executing command in a temporary dev container: '$@'"
# docker-compose run --rm <service_name> <command> works by overriding the service's CMD.
# Here, base_dev_service has CMD ["tail", "-f", "/dev/null"], so we override it.
# The command needs to be run with sh -c to interpret strings with spaces correctly.
docker-compose run --rm base_dev_service sh -c "$@" 