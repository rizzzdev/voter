# syntax=docker/dockerfile:1

# ---- Stage 1: Build & Dependencies ----
FROM oven/bun:1.4-alpine AS builder
WORKDIR /app

COPY package.json bun.lock ./
COPY prisma ./prisma/
RUN bun install --frozen-lockfile

RUN bun x prisma generate

COPY . .
RUN bun run build

# ---- Stage 2: Production Runner (Hardened Non-Root) ----
FROM oven/bun:1.4-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV TZ=Asia/Jakarta

RUN mkdir -p /app/uploads && chown -R bun:bun /app/uploads

USER bun

COPY --chown=bun:bun --from=builder /app/package.json /app/bun.lock ./
COPY --chown=bun:bun --from=builder /app/node_modules ./node_modules
COPY --chown=bun:bun --from=builder /app/build ./build
COPY --chown=bun:bun --from=builder /app/prisma ./prisma
COPY --chown=bun:bun --from=builder /app/prisma.config.ts ./prisma.config.ts
COPY --chown=bun:bun --from=builder /app/src/lib/db/generated ./src/lib/db/generated

EXPOSE 3000

CMD ["bun", "build/index.js"]
