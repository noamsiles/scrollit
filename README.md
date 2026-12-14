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
- Uses only the fields the Alpaca News API returns: headline, summary, and
  the article body when ALPACA_INCLUDE_CONTENT=true. The publisher's page is
  never downloaded (see CONTENT SOURCES AND LICENSING below)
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
ALPACA_KEY_ID=your_alpaca_key_id
ALPACA_SECRET_KEY=your_alpaca_secret_key
ALPACA_MARKET_DATA_URL=https://data.alpaca.markets

# Optional. Ask Alpaca for the article body via its include_content
# parameter. Defaults to false: the body may contain HTML, which would end
# up in the caption and burned into the video. Strip HTML before enabling.
ALPACA_INCLUDE_CONTENT=false
# Optional. Skip articles that came back with no body. Defaults to false.
ALPACA_EXCLUDE_CONTENTLESS=false
# Optional. Comma-separated tickers the news feed covers. Defaults to the
# large-cap list in server/src/config/symbols.ts. Unfiltered, Alpaca returns
# mostly micro-cap press releases, which make a feed nobody scrolls.
# Set to * to poll everything.
ALPACA_SYMBOLS=AAPL,MSFT,NVDA
# Optional. Job intervals IN MINUTES. Each default is 180, i.e. 3 hours:
# the literal in the code reads 3 * 60 as if it were seconds, but it is
# multiplied by a minute. Set them to 3 for a feed that actually refreshes.
LOAD_NEWS_INTERVALS=3
SUMMERIZE_INTERVALS=3
VIDEO_INTERVALS=3
# Headquarters photographs come from Wikimedia Commons; most are CC BY-SA.
# 'false' keeps only CC0, public-domain and CC BY photos (37 of 116).
REEL_IMAGES_SHARE_ALIKE=true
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
CONTENT SOURCES AND LICENSING
--------------------------------------------------

Every reel is derived from a third party's reporting. Read this before
showing the feed to anyone outside your own machine.

WHERE THE TEXT COMES FROM:
- Only the fields the Alpaca News API returns: headline, summary, and the
  article body when ALPACA_INCLUDE_CONTENT=true (Alpaca's documented
  include_content parameter). Default is false.
- The published caption is a machine summary of that text, not a copy of
  the article.
- source and url from the API are returned to the client on every reel so
  the publisher can be credited and linked.

REMOVED, DO NOT REINTRODUCE:
- An earlier version downloaded the publisher's article page directly and
  extracted the full body with Readability. That path has been removed.

WHAT ALPACA'S TERMS SAY (NOT LEGAL ADVICE - READ THEM YOURSELF):
Source: Alpaca Terms and Conditions, linked from
https://alpaca.markets/disclosures
"Content" is defined there to include "general news and information,
commentary, research reports".

- Section "Content": "Content is provided exclusively for personal and
  noncommercial access and use. No part of the Service or Content may be
  copied, reproduced, republished, uploaded, posted, publicly displayed,
  encoded, translated, transmitted or distributed in any way (including
  'mirroring') to any other computer, server, web site or other medium for
  publication or distribution or for any commercial enterprise, without
  Alpaca's express prior written consent."

- Section "Personal and Non-Commercial Usage": using the Content "for any
  other purposes, including without limitation commercial usage, or making
  the Services and Content available to others through your own application
  (a 'User Application')" requires giving Alpaca "30 days advance written
  notice prior to making such User Application available to others". Alpaca
  "reserves the right to restrict your User Application's connectivity to
  the Service and Content".

- Section "U.S. Residents Only": "The Content and the Service are intended
  for United States residents only."

- On trademarks: "You agree that you will not use any Marks for any purpose
  without the prior express written consent of the respective owners."
  Publisher names and logos are Marks.

So a public launch is not only a code question. At minimum it needs the
30-day written notice to Alpaca, plus a decision about the non-commercial
and US-residents-only clauses. Get that settled in writing first.

ALSO STILL OPEN:
- The article image from the API images[] array is the publisher's photo,
  and create-reel.ts burns it into the video background. This is the
  heaviest remaining exposure in the pipeline. Passing no imageUrl falls
  back to a generated gradient.
- Reels carry no "not investment advice" disclaimer, and no visible source
  credit is drawn into the video itself.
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
