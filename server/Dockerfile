FROM node:20-bookworm-slim

RUN apt-get update \
  && apt-get install -y --no-install-recommends ffmpeg ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Root tsconfigs (needed because server tsconfig extends ../tsconfig.base.json)
COPY tsconfig.base.json tsconfig.json ./

# Install server deps
COPY server/package*.json ./server/
RUN cd server && npm ci

# Copy server source
COPY server ./server

# Build
RUN cd server && npm run build

# Keep prod deps only
RUN cd server && npm prune --omit=dev

ENV NODE_ENV=production
EXPOSE 3000

CMD ["sh", "-c", "cd /app/server && npm start"]
