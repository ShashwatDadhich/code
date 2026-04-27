# Go API Server

The Go service acts as the communication gateway for classroom sessions, real-time events, and AI intervention delivery.

## Structure

- `cmd/server` - executable entrypoint
- `internal/server` - HTTP routing and handlers

## Responsibilities

- Accept session events from the web client.
- Forward normalized events to analytics and AI services.
- Return hints, recommendations, and teacher actions to connected clients.