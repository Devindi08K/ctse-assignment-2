from typing import Dict, Any

from langchain_ollama import ChatOllama

from .observability import log_event
from .state import WorkflowState
from .tools import fetch_wikipedia_summary


def _llm() -> ChatOllama:
    """Create local Ollama chat model instance."""
    return ChatOllama(model="llama3:8b", temperature=0.2)


def resource_agent(state: WorkflowState) -> Dict[str, Any]:
    """Attach references and resources for planned topics."""
    run_id = state["run_id"]
    wiki_context = fetch_wikipedia_summary(state["goal"])
    log_event(run_id, "ResourceAgent", "tool_call", {"tool": "fetch_wikipedia_summary", "query": state["goal"]})
    log_event(run_id, "ResourceAgent", "tool_output", {"tool": "fetch_wikipedia_summary", "excerpt": wiki_context[:200]})

    prompt = (
        "You are an educational resource curator.\n"
        f"Goal: {state['goal']}\n"
        f"Curriculum draft:\n{state.get('curriculum_plan', '')}\n"
        f"Wikipedia context:\n{wiki_context}\n"
        "Return a curated list of free resources (official docs, videos, practice sites)."
    )
    log_event(run_id, "ResourceAgent", "llm_input", {"prompt": prompt})
    result = _llm().invoke(prompt).content
    log_event(run_id, "ResourceAgent", "llm_output", {"text": str(result)})
    return {"resources": str(result)}