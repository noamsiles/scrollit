FROM node:20-bookworm-slim

# ffmpeg + certs for https downloads
RUN apt-get update \
  && apt-get install -y --no-install-recommends ffmpeg ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# install deps (use caching)
COPY package*.json ./
RUN npm ci

# copy source and build
COPY . .
RUN npm run build

# keep only production deps (optional but good)
RUN npm prune --omit=dev

ENV NODE_ENV=production
EXPOSE 3000

CMD ["npm", "start"]
