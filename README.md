# EventDock

EventDock is a web application for publishing, searching, and managing local meetups, workshops, and tech talks.

**Team:** Berikzhan Abilmansur, Adema Berimzhanova, Alimbaev Alisher

## Tech Stack

- Node.js 20+
- Express 5 (ES Modules)
- Vanilla HTML, CSS, and JavaScript (`fetch`)
- In-memory storage

## Project Structure

- `client/` - frontend layout, styles, and browser `fetch` logic
- `server/` - Express 5 REST API (`/api/events`) and static file serving (see [server/README.md](server/README.md) for full API details)

## Quick Start

Requires Node.js 20 or newer:

```bash
cd server
npm ci
npm run dev
```

Open http://localhost:3000 in your browser. Set the `PORT` environment variable to run on a different port.

## API Overview

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/events?search=&limit=` | List, search, or limit events |
| GET | `/api/events/:id` | Get a single event by ID |
| POST | `/api/events` | Create a new event |
| PUT | `/api/events/:id` | Update an existing event |
| DELETE | `/api/events/:id` | Delete an event |
