import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict


LOG_DIR = Path("logs")


def log_event(run_id: str, agent: str, event_type: str, payload: Dict[str, Any]) -> None:
    """Append a structured JSONL trace event for AgentOps observability."""
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    output_file = LOG_DIR / f"{run_id}.jsonl"
    event = {
        "ts": datetime.now(timezone.utc).isoformat(),
        "run_id": run_id,
        "agent": agent,
        "event_type": event_type,
        "payload": payload,
    }
    with output_file.open("a", encoding="utf-8") as f:
        f.write(json.dumps(event, ensure_ascii=True) + "\n")
