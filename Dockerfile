# Build dist/ with pnpm build before building this image.
FROM ghcr.io/nginx/nginx-unprivileged:1.30.8-alpine-slim@sha256:bb9e3d088ffe714630d4b7bc8f76dd27dd905b24c4436819069555db5fd81e00

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY dist/ /srv/portfolio/
