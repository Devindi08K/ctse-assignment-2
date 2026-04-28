from typing import Dict, Any

from langchain_ollama import ChatOllama

from .observability import log_event
from .state import WorkflowState
from .tools import load_local_topics


def _llm() -> ChatOllama:
    """Create local Ollama chat model instance."""
    return ChatOllama(model="llama3:8b", temperature=0.2)


def curriculum_agent(state: WorkflowState) -> Dict[str, Any]:
    """Create topic sequence from learner profile and local topic DB."""
    run_id = state["run_id"]
    topics = load_local_topics(state["learner_level"])
    log_event(run_id, "CurriculumAgent", "tool_call", {"tool": "load_local_topics", "level": state["learner_level"]})
    log_event(run_id, "CurriculumAgent", "tool_output", {"tool": "load_local_topics", "topics_count": len(topics)})

    prompt = (
        "You are a curriculum designer.\n"
        f"Goal: {state['goal']}\n"
        f"Constraints: {state.get('coordinator_notes', '')}\n"
        f"Candidate topics: {topics}\n"
        f"Weekly hours: {state['weekly_hours']}\n"
        "Produce an 8-week plan with weekly objectives and prerequisites."
    )
    log_event(run_id, "CurriculumAgent", "llm_input", {"prompt": prompt})
    result = _llm().invoke(prompt).content
    log_event(run_id, "CurriculumAgent", "llm_output", {"text": str(result)})
    return {"curriculum_plan": str(result)}