# syntax=docker/dockerfile:1.7
#
# Handsy storefront for the VPS: Next.js `standalone` build. (Vercel does not
# use this file.)
#
# NEXT_PUBLIC_* values are inlined into the JS bundle at BUILD time, so they
# are build args. On the VPS, /srv/bin/deploy passes every NEXT_PUBLIC_* line
# from /srv/handsymarket/env/storefront.env as a build arg. Server secrets
# (STOREFRONT_REVALIDATE_SECRET) are runtime env and never enter the image.
#
# The build prerenders ISR pages (home, collections, vendors, sitemap), which
# fetch from NEXT_PUBLIC_SERVER_URL. If the API is unreachable while building,
# those pages come out empty until revalidated: after such a deploy, POST
# {"paths":["/"]} to /api/revalidate.

ARG NODE_VERSION=24

FROM node:${NODE_VERSION}-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,id=npm-cache,target=/root/.npm \
    npm ci --no-audit --no-fund

FROM node:${NODE_VERSION}-alpine AS build
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG NEXT_PUBLIC_SERVER_URL
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_CURRENCY
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_ANON_KEY
ARG NEXT_PUBLIC_RAZORPAY_KEY_ID
# Build args are environment variables for RUN only (none persist in the image).
# One that was not given is an empty string, which src/lib/config.ts rejects
# ("" is not a URL); unset those so an optional value counts as absent.
RUN for v in NEXT_PUBLIC_SERVER_URL NEXT_PUBLIC_SITE_URL NEXT_PUBLIC_CURRENCY \
             NEXT_PUBLIC_SUPABASE_URL NEXT_PUBLIC_SUPABASE_ANON_KEY NEXT_PUBLIC_RAZORPAY_KEY_ID; do \
      eval "[ -n \"\${$v}\" ] || unset $v"; \
    done && npm run build

FROM node:${NODE_VERSION}-alpine AS runtime
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
WORKDIR /app
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
# Probed by Docker and by the deploy script's pre-flight; an unhealthy release
# never replaces the live one.
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --start-interval=2s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"]
CMD ["node", "server.js"]
