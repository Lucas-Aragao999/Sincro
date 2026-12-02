FROM node:24-bookworm-slim AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM dependencies AS build
COPY src ./src
COPY public ./public
COPY DEV/docs/initialDocs/Sincro ./DEV/docs/initialDocs/Sincro
COPY vite.config.js index.html ./
RUN npm run build

FROM dependencies AS runtime-dependencies
RUN npm prune --omit=dev --offline --no-audit

FROM node:24-bookworm-slim
WORKDIR /app
COPY --from=runtime-dependencies --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./
COPY --chown=node:node server ./server
COPY --chown=node:node db ./db
USER node
EXPOSE 34781
CMD ["node", "server/index.js"]
