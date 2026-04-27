# Analytics and LLM Service

This service uses FastAPI to process learner activity, score progress, and orchestrate AI agents that help intervene in the classroom workflow.

## Structure

- `app/main.py` - service entrypoint
- `app/api.py` - HTTP endpoints
- `app/agents.py` - analytics and LLM agent logic

## Responsibilities

- Analyze session events from the Go gateway.
- Generate hints, intervention signals, and teacher recommendations.
- Keep the AI logic isolated from the web frontends.