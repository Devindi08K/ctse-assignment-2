import json
import re
from pathlib import Path
from typing import Dict, List

import requests


def sanitize_goal_text(goal: str) -> str:
    """Sanitize user goal text to reduce prompt-injection style noise."""
    cleaned = re.sub(r"[<>`$]", "", goal).strip()
    return cleaned[:400]


def load_local_topics(learner_level: str) -> List[str]:
    """Load domain topics from a local JSON knowledge file by level."""
    db_path = Path("data/education_topics.json")
    if not db_path.exists():
        raise FileNotFoundError("Expected local topic database at data/education_topics.json")
    with db_path.open("r", encoding="utf-8") as f:
        data: Dict[str, List[str]] = json.load(f)
    return data.get(learner_level.lower(), data.get("beginner", []))


def fetch_wikipedia_summary(query: str) -> str:
    """Fetch concise educational context using Wikipedia's free public API."""
    encoded_query = requests.utils.quote(query)
    url = f"https://en.wikipedia.org/api/rest_v1/page/summary/{encoded_query}"
    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        payload = response.json()
        return str(payload.get("extract", "No summary found."))[:800]
    except requests.RequestException as exc:
        return f"Resource lookup failed: {exc}"


def save_markdown_plan(run_id: str, content: str) -> str:
    """Save final generated plan to local markdown output."""
    output_dir = Path("outputs")
    output_dir.mkdir(parents=True, exist_ok=True)
    output_path = output_dir / f"study_plan_{run_id}.md"
    output_path.write_text(content, encoding="utf-8")
    return str(output_path)
