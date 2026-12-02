## Middleware & Authentication

### What is Middleware?
In Express, **middleware** is a function that sits between an incoming HTTP request and the final route controller. It inspects or modifies the request (`req`) before deciding whether to pass control forward (`next()`) or reject the request early.

### Purpose in This Project
Instead of repeating JWT verification logic inside every protected controller, authentication is centralized into a single reusable middleware (`identifyUser`). This provides:
- **Centralized Security:** Blocks unauthenticated requests with a `401` status before they reach database queries.
- **Clean Separation of Concerns:** Separates *authentication* ("who is the user?") from *business logic* ("fetch the post and verify ownership").
- **Shared User Context:** Attaches the decoded user payload to `req.user` so downstream controllers can immediately identify the requester.

### How `identifyUser` Works
1. **Extracts Token:** Reads the JWT from `req.cookies.token` (returns `401 Unauthorized` if missing).
2. **Verifies Identity:** Validates the token signature using `process.env.JWT_SECRET` (returns `401 Unauthorized` if expired or invalid).
3. **Forwards Request:** Sets `req.user = decoded` and calls `next()` to pass execution to the route controller.

### Example Protected Route

#### `GET /api/posts/:postId`
Fetches a single post by ID. Protected by `identifyUser` and restricted to the post's owner (`post.user === req.user.id`).

- **Middleware:** `identifyUser`
- **Responses:**
  - `200 OK` – Post fetched successfully.
  - `400 Bad Request` – Invalid MongoDB `ObjectId` format.
  - `401 Unauthorized` – Missing or invalid token.
  - `403 Forbidden` – Authenticated user does not own the post.
  - `404 Not Found` – Post not found.
