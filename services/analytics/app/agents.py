class InterventionAgent:
    def analyze(self, event: dict[str, str]) -> dict[str, str]:
        code_snapshot = event.get("code_snapshot", "")
        risk_level = "medium" if len(code_snapshot.strip()) < 40 else "low"
        hint = "Ask the student to break the problem into smaller steps."

        return {
            "risk_level": risk_level,
            "hint": hint,
        }