from typing import Dict, Any

from langchain_ollama import ChatOllama

from .observability import log_event
from .state import WorkflowState
from .tools import sanitize_goal_text, load_local_topics, fetch_wikipedia_summary, save_markdown_plan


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
