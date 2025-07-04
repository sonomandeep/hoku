FROM node:22.13.1-alpine3.21 AS base
WORKDIR /app
RUN npm install -g pnpm@10.6.5 && npm install -g turbo@2.4.4

FROM base AS builder
WORKDIR /app
COPY . .
RUN turbo prune sync-engine --docker

FROM base AS installer
WORKDIR /app 
COPY --from=builder /app/out/json/ .
RUN pnpm install
COPY --from=builder /app/out/full/ .
RUN pnpm build

FROM base AS runner
WORKDIR /app
COPY --from=installer /app .

EXPOSE 8080
CMD ["node", "apps/sync-engine/dist/index.js"]
