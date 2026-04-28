import argparse
import uuid
from typing import Any, Dict

from .graph import build_graph


def run_workflow(goal: str, level: str, hours: int) -> Dict[str, Any]:
    """Execute the local education MAS workflow."""
    app = build_graph()
    initial_state = {
        "run_id": uuid.uuid4().hex[:10],
        "goal": goal,
        "learner_level": level,
        "weekly_hours": hours,
    }
    return app.invoke(initial_state)


def _cli() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Run education MAS using local Ollama.")
    parser.add_argument("--goal", type=str, required=True, help="Learning goal.")
    parser.add_argument("--level", type=str, default="beginner", help="Learner level.")
    parser.add_argument("--hours", type=int, default=8, help="Available weekly hours.")
    return parser.parse_args()


if __name__ == "__main__":
    args = _cli()
    output = run_workflow(args.goal, args.level, args.hours)
    print("\n=== MAS EXECUTION COMPLETE ===")
    print(f"Output file: {output.get('final_output_path', 'N/A')}")
