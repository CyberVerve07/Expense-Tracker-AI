# syntax=docker/dockerfile:1

FROM node:20-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json ./
COPY frontend/package.json ./frontend/package.json
COPY backend/package.json ./backend/package.json

RUN npm ci --workspace=frontend --include-workspace-root

FROM node:20-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY package.json package-lock.json ./
COPY frontend ./frontend

ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build -w frontend

# Normalize standalone output whether Next.js traces from workspace root or frontend/
RUN mkdir -p /app/dist && \
    if [ -f /app/frontend/.next/standalone/frontend/server.js ]; then \
      cp -r /app/frontend/.next/standalone/frontend/. /app/dist/ && \
      cp -r /app/frontend/.next/standalone/node_modules /app/dist/node_modules; \
    else \
      cp -r /app/frontend/.next/standalone/. /app/dist/; \
    fi && \
    mkdir -p /app/dist/.next && \
    cp -r /app/frontend/.next/static /app/dist/.next/static

FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/dist ./

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
