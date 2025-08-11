# Use an official Node.js LTS image as a parent image
FROM node:20-slim

# Set the working directory in the container
WORKDIR /app

# Install Bun
RUN apt-get update && apt-get install -y curl unzip && \
    curl -fsSL https://bun.sh/install | bash && \
    mv /root/.bun/bin/bun /usr/local/bin/bun

# Copy package.json and bun.lockb to leverage Docker cache
COPY package.json bun.lockb ./

# Copy turbo.json and lefthook.yml
COPY turbo.json lefthook.yml ./

# Copy the rest of the monorepo configuration files
COPY biome.json .npmrc tsconfig.json ./
COPY vitest.config.ts vitest.workspace.ts ./

# Install project dependencies using Bun
RUN bun install --frozen-lockfile

# Copy the entire monorepo source code
COPY . .

# Optional: If lefthook setup is crucial for your tests/linting beyond pre-commit
# RUN bunx lefthook install

# Define the command to run when the container starts
# This will execute build, lint, and test sequentially.
# If any command fails, the docker run will exit with an error.
CMD ["sh", "-c", "bun run build && bun run lint && bun run test"] 