# Same pattern as the usual local Hugo image, minus module vendoring: the heraldry theme is in-tree.
ARG HUGO_IMAGE=hugomods/hugo:exts-0.146.0
FROM ${HUGO_IMAGE} AS base

ENV HUGO_CACHEDIR=/tmp/hugo_cache
WORKDIR /src
COPY . ./

# Production: static build served by nginx (used by `aspire publish`, selected with the "site" stage)
FROM base AS build
ARG BASE_URL=http://localhost/
RUN hugo --minify --baseURL "${BASE_URL}" --destination /out

FROM nginxinc/nginx-unprivileged:alpine AS site
COPY --from=build /out /usr/share/nginx/html
EXPOSE 8080

# Development (default, last stage): Hugo live-reload server
FROM base AS dev
# Listen on all interfaces so the server is reachable through port mappings
ENTRYPOINT ["sh", "-c", "exec hugo \"$@\" --bind 0.0.0.0", "hugo"]
