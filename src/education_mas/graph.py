from langgraph.graph import StateGraph, END

from .coordinator import coordinator_agent
from .curriculum import curriculum_agent
from .resource import resource_agent
from .assessment import assessment_agent
from .state import WorkflowState


def build_graph():
    """Build sequential 4-agent LangGraph workflow."""
    workflow = StateGraph(WorkflowState)
    workflow.add_node("coordinator", coordinator_agent)
    workflow.add_node("curriculum", curriculum_agent)
    workflow.add_node("resources", resource_agent)
    workflow.add_node("assessment", assessment_agent)

    workflow.set_entry_point("coordinator")
    workflow.add_edge("coordinator", "curriculum")
    workflow.add_edge("curriculum", "resources")
    workflow.add_edge("resources", "assessment")
    workflow.add_edge("assessment", END)

    return workflow.compile()
