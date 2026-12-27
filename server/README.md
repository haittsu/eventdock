# EventDock

EventDock is a small web app for publishing, searching and managing local meetups and workshops.

Team: Adema, Alisher, Abilmansur

## Getting started

Requires Node.js 20 or newer. Run from the `server` folder:

```bash
npm ci
npm run dev
```

The app opens at http://localhost:3000. Set the `PORT` environment variable to use another port.

## API

| Method | Path | Body | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | /api/events?search=&limit= | - | 200 | 400 |
| GET | /api/events/:id | - | 200 | 400, 404 |
| POST | /api/events | title, category, location, capacity | 201 | 400 |
| PUT | /api/events/:id | title, category, location, capacity | 200 | 400, 404 |
| DELETE | /api/events/:id | - | 204 | 400, 404 |

## Folder structure

- `src/routes` - connects URLs to handlers
- `src/middleware` - logging, validation and error handling
- `src/controllers` - handles requests and sends responses
- `src/models` - stores events in memory

## Example

```bash
curl http://localhost:3000/api/events/1
```

```json
{"id":1,"title":"Frontend Meetup","category":"meetup","location":"Hub Hall A","capacity":40}
```