# OpenTodo website: built with Astro from the pinned site bundle, served by nginx.
# Coolify: build pack Dockerfile, base directory /, port 80. No variables needed.

# 1. Build: fetch the bundle pinned in bundle.json, check the content, build dist/.
FROM node:22-alpine@sha256:83d923b3c7447fd998cbada9d918d67f64efc7375a104f4ce681f0e8cd496400 AS build
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# Production builds refuse preview bundles (website-platform spec).
ENV SITE_ENV=production
# The pictures of the last build of main, so only new ones are encoded (scripts/image-cache.mjs).
RUN node scripts/image-cache.mjs fetch && npm run build

# 2. Serve the static output.
# The stable branch, which gets nginx's security fixes; Dependabot moves the digest.
FROM nginx:1.30-alpine@sha256:83cc137be6094da4a311e2882a048eb15d463ff06250f4c05dd611d27468bdce
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /site/dist/ /usr/share/nginx/html/
# The system packages' fixes since the base image was built. After the pages, so a new build does not reuse an old layer.
RUN apk upgrade --no-cache
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
