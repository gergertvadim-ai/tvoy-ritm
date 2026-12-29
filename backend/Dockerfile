FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev && chown -R node:node /app
COPY --from=build --chown=node:node /app/dist ./dist
COPY --from=build --chown=node:node /app/src/db/migrations ./dist/db/migrations
COPY --from=build --chown=node:node /app/src/db/seed-data.json ./dist/db/seed-data.json
USER node
EXPOSE 3000
CMD ["sh", "-c", "node dist/db/migrate.js && node dist/scripts/seed-catalog.js && node dist/server.js"]
