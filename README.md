# API My Social Network

REST API for events, groups, discussions, albums, polls, ticketing, shopping list, and carpooling.

## Setup

```
cp .env.example .env
npm install
npm run dev
```

## Base URL

`/api`

## Endpoints (main)

- Users: `GET/POST /api/users`, `GET/PUT/DELETE /api/users/:id`
- Groups: `GET/POST /api/groups`, `GET/PUT/DELETE /api/groups/:id`
- Events: `GET/POST /api/events`, `GET/PUT/DELETE /api/events/:id`
- Threads: `GET/POST /api/threads`, `GET/DELETE /api/threads/:id`
- Messages: `GET/POST /api/messages`, `GET/DELETE /api/messages/:id`
- Albums: `GET/POST /api/albums`, `GET/DELETE /api/albums/:id`
- Photos: `GET/POST /api/photos`, `GET/DELETE /api/photos/:id`
- Photo comments: `GET /api/photos/comments/all`, `POST /api/photos/comments`
- Polls: `GET/POST /api/polls`, `GET /api/polls/:id`
- Poll questions: `POST /api/polls/questions`
- Poll choices: `POST /api/polls/choices`
- Poll responses: `POST /api/polls/responses`
- Ticket types: `GET/POST /api/tickets/types`
- Ticket purchases: `GET/POST /api/tickets/purchases`
- Shopping items: `GET/POST /api/shopping-items`
- Carpool rides: `GET/POST /api/carpool-rides`

## Notes

- Validation is enforced with Zod on create/update endpoints.
- Unique constraints: user email, per-question poll response, per-event buyer email for ticketing,
  per-event shopping item name.
- Threads must link to either `groupId` or `eventId` (not both).
