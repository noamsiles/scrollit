FROM node:20-bookworm-slim

WORKDIR /repo

# Root TS configs
COPY tsconfig.json tsconfig.base.json ./

# Client deps
COPY client/package*.json ./client/
RUN cd client && npm ci

# Explicitly copy client TS configs (important)
COPY client/tsconfig*.json ./client/

# Copy the rest of the client source
COPY client ./client

# Build
RUN cd client && npm run build
