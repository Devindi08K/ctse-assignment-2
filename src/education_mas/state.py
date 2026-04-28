from typing import TypedDict, NotRequired, List, Dict, Any


class WorkflowState(TypedDict):
    """Shared global state passed across all agents."""

    run_id: str
    goal: str
    learner_level: str
    weekly_hours: int
    constraints: NotRequired[List[str]]
    coordinator_notes: NotRequired[str]
    curriculum_plan: NotRequired[str]
    resources: NotRequired[str]
    assessments: NotRequired[str]
    final_output_path: NotRequired[str]
    trace: NotRequired[List[Dict[str, Any]]]
