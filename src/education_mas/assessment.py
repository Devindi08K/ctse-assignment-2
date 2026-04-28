from typing import Dict, Any

from langchain_ollama import ChatOllama

from .observability import log_event
from .state import WorkflowState
from .tools import save_markdown_plan


def _llm() -> ChatOllama:
    """Create local Ollama chat model instance."""
    return ChatOllama(model="llama3:8b", temperature=0.2)


def assessment_agent(state: WorkflowState) -> Dict[str, Any]:
    """Create evaluation activities and export final output."""
    run_id = state["run_id"]
    prompt = (
        "You are an assessment designer.\n"
        f"Goal: {state['goal']}\n"
        f"Curriculum:\n{state.get('curriculum_plan', '')}\n"
        f"Resources:\n{state.get('resources', '')}\n"
        "Create weekly quizzes, mini-project milestones, and a final rubric."
    )
    log_event(run_id, "AssessmentAgent", "llm_input", {"prompt": prompt})
    result = _llm().invoke(prompt).content
    assessments = str(result)
    log_event(run_id, "AssessmentAgent", "llm_output", {"text": assessments})

    final_markdown = (
        f"# Personalized Study Plan\n\n"
        f"## Goal\n{state['goal']}\n\n"
        f"## Coordinator Notes\n{state.get('coordinator_notes', '')}\n\n"
        f"## Curriculum\n{state.get('curriculum_plan', '')}\n\n"
        f"## Resources\n{state.get('resources', '')}\n\n"
        f"## Assessments\n{assessments}\n"
    )
    output_path = save_markdown_plan(run_id, final_markdown)
    log_event(run_id, "AssessmentAgent", "tool_call", {"tool": "save_markdown_plan"})
    log_event(run_id, "AssessmentAgent", "tool_output", {"tool": "save_markdown_plan", "path": output_path})

    return {"assessments": assessments, "final_output_path": output_path}