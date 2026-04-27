from fastapi import FastAPI
from pydantic import BaseModel, Field

from .agents import InterventionAgent

app = FastAPI(title="Analytics Service", version="0.1.0")
agent = InterventionAgent()


class ActivityEvent(BaseModel):
    session_id: str = Field(..., min_length=1)
    student_id: str = Field(..., min_length=1)
    code_snapshot: str = Field(default="")
    event_type: str = Field(default="code_update")


@app.get("/healthz")
def healthz() -> dict[str, bool]:
    return {"ok": True}


@app.post("/api/v1/analyze")
def analyze_activity(event: ActivityEvent) -> dict[str, str]:
    result = agent.analyze(event.model_dump())
    return {
        "session_id": event.session_id,
        "student_id": event.student_id,
        "risk_level": result["risk_level"],
        "hint": result["hint"],
    }