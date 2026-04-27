# Architecture Overview

## System Diagram

```mermaid
flowchart LR
    Student[Student Notebook / Editor] --> Web[Next.js Student UI]
    Teacher[Teacher Dashboard] --> TeacherUI[Next.js Teacher UI]
    TeacherUI --> Gateway[Go API Server]
    Web --> Gateway

    Notebook[Jupyter Notebook Modules / JupyterLab Extension] <--> Web

    Gateway --> AI[Python FastAPI Analytics + LLM Agents]
    AI --> Gateway

    Gateway --> Events[(Session Events / Activity Store)]
    AI --> Analytics[(Analytics / Insights Store)]

    Gateway --> Realtime[Real-time Updates]
    Realtime --> Web
    Realtime --> TeacherUI

    AI --> Intervention[Hints / Interventions / Recommendations]
    Intervention --> Web
    Intervention --> TeacherUI
```

## Interaction Flow

```mermaid
sequenceDiagram
    participant Student as Student
    participant Web as Next.js Student UI
    participant Go as Go API Server
    participant AI as Python FastAPI + LLM Agents
    participant Teacher as Next.js Teacher UI
    participant Notebook as Jupyter Notebook / JupyterLab

    Student->>Web: Code, run, and request help
    Web->>Go: Send session event and code state
    Notebook->>Web: Notebook/module updates
    Go->>AI: Forward activity for analysis
    AI-->>Go: Hint, risk signal, or recommendation
    Go-->>Web: Deliver intervention to student
    Go-->>Teacher: Stream live classroom context
    Teacher->>Go: Approve, annotate, or intervene
    Go-->>Web: Push teacher action back to student
```

## Responsibilities

### Next.js Frontends
- Provide separate teacher and student experiences.
- Render collaborative coding, lesson context, and AI feedback.
- Use Tailwind CSS for layout, responsiveness, and theming.

### Jupyter Notebook / JupyterLab Layer
- Hosts notebook-based learning workflows.
- Exposes TypeScript-based modules and extension hooks for richer notebook interactions.
- Bridges notebook state into the platform’s shared session model.

### Go API Server
- Serves as the central communication gateway.
- Handles session routing, message passing, and real-time coordination.
- Keeps the frontend and analytics services loosely coupled.

### Python FastAPI Analytics + LLM Agents
- Processes event streams and learner activity.
- Runs analytics, intervention logic, and AI agent orchestration.
- Produces hints, risk signals, and teacher-facing recommendations.

## Data Flow

- User actions originate in the notebook or web UI.
- The Go server normalizes and forwards those events.
- FastAPI services transform raw events into analytics and AI outputs.
- Teacher and student UIs receive the resulting interventions in real time.

## Initial Design Goals

- Keep session communication explicit and API-driven.
- Separate instructional logic from UI concerns.
- Make the AI layer observable and replaceable.
- Support incremental expansion from a single classroom flow to multi-course usage.
