FROM node:24-bookworm-slim AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY app.json tsconfig.json ./
COPY assets/ ./assets/
COPY src/ ./src/
RUN npm test
RUN npx expo export --platform web

FROM caddy:2-alpine
COPY --from=build /app/dist/ /srv/
COPY Caddyfile /etc/caddy/Caddyfile

ENV PORT=3000
EXPOSE 3000
