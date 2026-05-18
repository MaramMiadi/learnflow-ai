# ─── Stage 1: Builder ────────────────────────────────────────────────────────
FROM node:20-alpine AS builder

# Enable corepack and pin pnpm version
RUN corepack enable && corepack prepare pnpm@9.15.9 --activate

WORKDIR /app

# --- Dependency layer (cached unless manifests/lockfile change) ---
# Copy workspace manifests and lockfile FIRST for optimal layer caching
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY packages/config/package.json          ./packages/config/
COPY packages/types/package.json           ./packages/types/
COPY services/user-service/package.json    ./services/user-service/

# Install all workspace dependencies with frozen lockfile
RUN pnpm install --frozen-lockfile

# --- Source layer ---
COPY packages/config/   ./packages/config/
COPY packages/types/    ./packages/types/
COPY services/user-service/ ./services/user-service/

# Build shared types package first (user-service depends on it)
RUN pnpm --filter @learnflow/types build

# Build user-service
RUN pnpm --filter user-service build

# ─── Stage 2: Production ─────────────────────────────────────────────────────
FROM node:20-alpine

WORKDIR /app

# Copy workspace root manifests needed for pnpm symlink resolution
COPY --from=builder /app/package.json          ./
COPY --from=builder /app/pnpm-workspace.yaml   ./

# Copy root node_modules (pnpm virtual store + workspace symlinks)
COPY --from=builder /app/node_modules          ./node_modules

# Copy built shared packages (includes packages/types/dist)
COPY --from=builder /app/packages              ./packages

# Copy service-level node_modules and compiled output
COPY --from=builder /app/services/user-service/node_modules  ./services/user-service/node_modules
COPY --from=builder /app/services/user-service/dist          ./services/user-service/dist
COPY --from=builder /app/services/user-service/package.json  ./services/user-service/

WORKDIR /app/services/user-service

EXPOSE 5001

# Run node directly — no npm overhead, no shell lookup issues
CMD ["node", "dist/index.js"]
