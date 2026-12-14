FROM node:20-bookworm-slim

# ffmpeg is still used by the fallback renderer.
# The rest are the shared libraries Chrome Headless Shell needs, from
# https://www.remotion.dev/docs/docker
RUN apt-get update \
  && apt-get install -y --no-install-recommends \
    ffmpeg ca-certificates \
    libnss3 libdbus-1-3 libatk1.0-0 libgbm-dev libasound2 libxrandr2 \
    libxkbcommon-dev libxfixes3 libxcomposite1 libxdamage1 \
    libatk-bridge2.0-0 libpango-1.0-0 libcairo2 libcups2 \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Root tsconfigs (needed because server tsconfig extends ../tsconfig.base.json)
COPY tsconfig.base.json tsconfig.json ./

# Install server deps. esbuild's postinstall is approved explicitly: npm skips
# install scripts non-interactively, and @remotion/bundler needs the binary.
COPY server/package*.json ./server/
RUN cd server && npm ci --ignore-scripts=false --foreground-scripts \
  && npm rebuild esbuild

# Copy server source
COPY server ./server

# Build the Node code
RUN cd server && npm run build

# Download Chrome Headless Shell and pre-bundle the compositions, so the first
# render pays for neither. Uses the Node API: @remotion/cli is not a dependency.
RUN cd server && node scripts-prepare-remotion.mjs

ENV NODE_ENV=production
EXPOSE 3000

CMD ["sh", "-c", "cd /app/server && npm start"]
