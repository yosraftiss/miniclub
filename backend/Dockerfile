# Image Docker du BACKEND (multi-stage = plusieurs étapes)
ARG NODE_VERSION=22

# ---- Étape 1 : installer les dépendances ----
FROM node:${NODE_VERSION}-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && node -e "require('express')"

# ---- Étape 2 : lancer les tests (le build échoue si un test échoue) ----
FROM deps AS test
COPY src ./src
COPY test ./test
RUN npm test

# ---- Étape 3 : image finale, sans les tests ----
FROM node:${NODE_VERSION}-alpine AS runtime
ARG APP_VERSION=dev
ENV NODE_ENV=production APP_VERSION=${APP_VERSION} PORT=3000
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY package.json ./
COPY src ./src
USER node
EXPOSE 3000
CMD ["node", "src/server.js"]