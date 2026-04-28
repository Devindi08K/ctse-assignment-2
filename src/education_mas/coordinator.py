from typing import Dict, Any

from langchain_ollama import ChatOllama

from .observability import log_event
from .state import WorkflowState
from .tools import sanitize_goal_text


def _llm() -> ChatOllama:
    """Create local Ollama chat model instance."""
    return ChatOllama(model="llama3:8b", temperature=0.2)


def coordinator_agent(state: WorkflowState) -> Dict[str, Any]:
    """Validate and refine learner objective."""
    run_id = state["run_id"]
    safe_goal = sanitize_goal_text(state["goal"])
    log_event(run_id, "CoordinatorAgent", "tool_call", {"tool": "sanitize_goal_text", "input": state["goal"]})
    log_event(run_id, "CoordinatorAgent", "tool_output", {"tool": "sanitize_goal_text", "output": safe_goal})

    prompt = (
        "You are a strict education planning coordinator.\n"
        f"Goal: {safe_goal}\n"
        f"Learner level: {state['learner_level']}\n"
        f"Weekly hours: {state['weekly_hours']}\n"
        "Return 3-5 planning constraints and assumptions as concise bullets."
    )
    log_event(run_id, "CoordinatorAgent", "llm_input", {"prompt": prompt})
    result = _llm().invoke(prompt).content
    log_event(run_id, "CoordinatorAgent", "llm_output", {"text": str(result)})
    return {"goal": safe_goal, "coordinator_notes": str(result)}