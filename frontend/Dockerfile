# Image Docker du FRONTEND (multi-stage)

# ---- Étape 1 : vérifier le code avec Node ----
FROM node:22-alpine AS check
WORKDIR /src
COPY public ./public
COPY test ./test
RUN node --check public/app.js && node test/check.js

# ---- Étape 2 : image finale = nginx + les fichiers du site ----
FROM nginx:1.27-alpine AS runtime
ENV BACKEND_URL=http://backend:3000
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=check /src/public /usr/share/nginx/html
EXPOSE 80