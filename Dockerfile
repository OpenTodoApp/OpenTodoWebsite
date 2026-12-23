# OpenTodo website: built with Astro from the pinned site bundle, served by nginx.
# Coolify: build pack Dockerfile, base directory /, port 80. No variables needed.

# 1. Build: fetch the bundle pinned in bundle.json, check the content, build dist/.
FROM node:25-alpine@sha256:bdf2cca6fe3dabd014ea60163eca3f0f7015fbd5c7ee1b0e9ccb4ced6eb02ef4 AS build
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# Production builds refuse preview bundles (website-platform spec).
ENV SITE_ENV=production
RUN npm run build

# 2. Serve the static output.
# The stable branch, which gets nginx's security fixes; Dependabot moves the digest.
FROM nginx:1.31-alpine@sha256:25a0ee122bb000ec1286aa01f6dd34c8e01fb1a2c730e723398c513093cdc2c8
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /site/dist/ /usr/share/nginx/html/
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
