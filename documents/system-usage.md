# System Usage

## Overview
This document describes how the system is used and the expected user workflows.

## Architecture Components

### Frontend (Next.js Web App)
- User interface built with React and Next.js
- Responsive design using Tailwind CSS
- Located in `apps/web/`

### Backend (Go Server)
- RESTful API server handling business logic
- High-performance request routing and processing
- Located in `services/go-server/`

### Analytics Service (Python)
- Data processing and analytics operations
- Agent-based workflows for analysis
- Located in `services/analytics/`

## User Workflows

### Primary Flow
1. User accesses the web application
2. Frontend sends requests to the Go server API
3. Go server processes requests and returns responses
4. Analytics service handles background processing as needed
5. Results are displayed on the frontend

### Data Flow
- Frontend → Go Server: HTTP/REST requests
- Go Server → Analytics Service: Internal service calls
- Analytics Service → Go Server: Response data
- Go Server → Frontend: JSON responses

## System Integration Points

- **Web-to-API**: HTTP requests to `/api` endpoints
- **API-to-Analytics**: Service-to-service communication
- **Real-time Updates**: WebSocket or polling mechanisms (if applicable)

