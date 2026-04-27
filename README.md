# AI-Assisted Interactive Teacher-Student Coding Platform

An interactive coding platform where teachers and students collaborate in real time, with AI agents helping intervene when learners get stuck, suggesting next steps, and supporting analytics-driven instruction.

## Vision

This platform combines four coordinated layers:

- **Student workspace**: a browser-based coding environment for hands-on learning.
- **Teacher interface**: an instructor dashboard to guide, monitor, and intervene.
- **AI intervention layer**: LLM-powered agents that analyze progress, suggest hints, and help unblock learners.
- **Analytics and orchestration layer**: services that coordinate sessions, capture activity, and pass data between clients and AI services.

## Proposed Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Notebook / coding environment**: Jupyter Notebook modules from TypeScript, JupyterLab extension support
- **Gateway / server communication**: Go API server for fast, reliable session and message passing
- **Analytics / AI services**: Python FastAPI for analytics pipelines and LLM agent orchestration
- **UI targets**: separate teacher and student experiences, both built with TypeScript

## Core Product Flow

1. A student starts a coding activity in the notebook or web editor.
2. The client sends events and code state to the Go server.
3. The server forwards relevant events to the analytics and AI layer.
4. Python FastAPI services evaluate progress, detect friction, and trigger agent responses.
5. The teacher dashboard receives live session context and intervention suggestions.
6. AI hints or instructor actions flow back to the student workspace in real time.

## Repository Contents

- [Architecture Overview](ARCHITECTURE.md)
- `README.md` - product overview and stack summary

## Scaffold Layout

- `apps/web` - Next.js + React + Tailwind student and teacher experience
- `services/go-server` - Go API gateway for session and real-time message passing
- `services/analytics` - Python FastAPI analytics and LLM agent service
- `notebooks` - Jupyter notebook and JupyterLab extension workspace

## Next Steps

- Define session, student, and teacher data models.
- Add API contracts between the Go server and FastAPI services.
- Scaffold the Next.js teacher dashboard and student workspace.
- Add notebook extension integration points for JupyterLab and TypeScript modules.
- Introduce authentication, observability, and event persistence.
