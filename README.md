SCROLLIT

Short-form video platform for financial news
===========================================

scrollit is a vertical short-video web application (Instagram Reels–style) focused on financial and stock market news.
Each reel represents a summarized market event presented as an autoplaying video.

The system is built as a full-stack, self-hosted platform using React, Fastify, MongoDB, FFmpeg, and Docker.

--------------------------------------------------
WHAT THE SYSTEM DOES
--------------------------------------------------

1. NEWS INGESTION
- Periodically fetches financial news from Alpaca Markets API
- Only news from a recent time window (e.g. last 24 hours)
- News items are immutable (no updates, only new entries)

2. ARTICLE SUMMARIZATION
- Extracts full article text from the news source URL
- Summarizes content into a short caption using Hugging Face Inference API
- Caption is optimized for short-form video consumption

3. VIDEO GENERATION
- Uses FFmpeg (CPU-only) to generate vertical 9:16 videos
- Videos contain:
  - Background color / gradient
  - Animated caption text
  - Optional soundtrack
- Output format: MP4 (H.264 video + AAC audio)
- Videos are stored locally and served as static assets

4. CONTENT DELIVERY
- Backend exposes API endpoints for reels
- Client fetches reels and displays them as an infinite vertical feed
- Supports autoplay, scroll snapping, mute toggle, and sharing

--------------------------------------------------
ARCHITECTURE OVERVIEW
--------------------------------------------------

Client:
- React
- TypeScript
- Vite
- Runs as a static build in production

Backend:
- Fastify
- TypeScript
- MongoDB
- FFmpeg
- Serves both API and static assets

Database:
- MongoDB (Docker container)

Deployment:
- Docker + Docker Compose
- Single host, self-contained setup

--------------------------------------------------
REPOSITORY STRUCTURE
--------------------------------------------------

root/
├── client/
│   ├── src/
│   ├── Dockerfile
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── db/
│   │   └── app.ts
│   │
│   ├── public/
│   │   ├── app/
│   │   └── reels/
│   │
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
├── tsconfig.json
├── tsconfig.base.json
└── README.txt

--------------------------------------------------
HOW TO START THE SYSTEM (PRODUCTION STYLE)
--------------------------------------------------

PREREQUISITES:
- Docker
- Docker Compose

--------------------------------------------------
ENVIRONMENT VARIABLES
--------------------------------------------------

.env.server
PORT=3000
DB_URL=mongodb://mongo:27017/scrollit
CLIENT_URL=http://localhost:5173
ALPACA_API_KEY=your_alpaca_key
ALPACA_API_SECRET=your_alpaca_secret
HF_API_KEY=your_huggingface_token

.env.client
VITE_API_BASE_URL=http://localhost:3000

--------------------------------------------------
RUNNING THE SYSTEM
--------------------------------------------------

docker compose up -d --build

Open in browser:
http://localhost:3000

--------------------------------------------------
ROUTES
--------------------------------------------------

Client:
/
/reel/:id

API:
GET /api/reels
GET /api/reels/:id
GET /health

Static:
/reels/*.mp4
/assets/*

--------------------------------------------------
DATABASE MODEL
--------------------------------------------------

new → summarized → video_pending → published

--------------------------------------------------
IMPORTANT NOTES
--------------------------------------------------

- MongoDB is accessed via hostname "mongo" inside Docker
- Client is served by Fastify in production
- SPA routing handled via notFound handler
- Videos are local files

--------------------------------------------------
END
--------------------------------------------------
