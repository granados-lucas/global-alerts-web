# syntax=docker/dockerfile:1
FROM node:24-alpine AS base
RUN npm install -g pnpm@12.11.2
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

FROM deps AS build
# Destino do rewrite de /api (só para uso sem balanceador, como no docker compose local); é gravado no build.
ARG API_URL=http://api
ENV API_URL=$API_URL
COPY . .
# O build não precisa da API nem de segredos (as páginas que leem a API são dinâmicas).
RUN pnpm build

FROM node:24-alpine AS runner
ENV NODE_ENV=production \
    HOSTNAME=0.0.0.0 \
    PORT=3000
WORKDIR /app
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]
