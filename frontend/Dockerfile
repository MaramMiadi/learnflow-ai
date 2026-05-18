# ─── Stage 1: Builder ────────────────────────────────────────────────────────
FROM node:20-alpine AS builder

RUN apk add --no-cache libc6-compat
RUN corepack enable && corepack prepare pnpm@9.15.9 --activate

WORKDIR /app

# --- Dependency layer (cached unless manifests/lockfile change) ---
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY packages/config/package.json      ./packages/config/
COPY packages/types/package.json       ./packages/types/
COPY frontend/package.json             ./frontend/

RUN pnpm install --frozen-lockfile

# --- Source layer ---
COPY packages/config/   ./packages/config/
COPY packages/types/    ./packages/types/
COPY frontend/          ./frontend/

# Build shared types first (frontend depends on @learnflow/types)
RUN pnpm --filter @learnflow/types build

# Build Next.js frontend
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm --filter @learnflow/frontend build

# ─── Stage 2: Production runner ──────────────────────────────────────────────
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser  --system --uid 1001 nextjs

# Set correct permissions for prerender cache
RUN mkdir -p frontend/.next && chown nextjs:nodejs frontend/.next

# Leverage Next.js standalone output to minimize image size
COPY --from=builder --chown=nextjs:nodejs /app/frontend/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/frontend/.next/static     ./frontend/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/frontend/public           ./frontend/public

USER nextjs

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "frontend/server.js"]
