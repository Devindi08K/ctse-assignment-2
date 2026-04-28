# SE4010 CTSE Assignment 2 Technical Report Draft

## Project Title
EduFlow-MAS: A Locally Hosted Multi-Agent Learning Plan Generator

## Team
- Team Name: [Add Team Name]
- Module: SE4010 - CTSE
- Domain: Education
- Date: [Add Submission Date]
- Repository: [Add GitHub/GitLab URL]

---

## 1. Problem Definition and Motivation

Students often start self-learning without a structured roadmap, leading to scope confusion, inconsistent practice, and weak assessment planning. Existing solutions are either:
- static templates that ignore learner context, or
- cloud chatbot solutions that require paid API keys and send data externally.

This project addresses that gap with a **local-first Multi-Agent System (MAS)** that generates a personalized study plan from a learner profile. The system must run fully offline/local (except optional free public resource lookups), use local SLMs via Ollama, and expose transparent execution traces for reliability and debugging.

### 1.1 Objectives
- Build a locally hosted 4-agent MAS for educational planning.
- Integrate custom Python tools for real-world actions (file I/O, API, validation).
- Preserve shared state across all agent handoffs without context loss.
- Add AgentOps observability for traceable inputs, tool calls, and outputs.
- Provide automated evaluation scripts for accuracy and safety constraints.

### 1.2 Scope
- Input: learning goal, learner level, weekly available study hours.
- Output: complete study plan including weekly curriculum, resources, and assessment rubrics.
- Execution: fully local SLM orchestration using LangGraph + Ollama.

---

## 2. System Architecture

The project uses a **Coordinator -> Curriculum -> Resource -> Assessment** architecture orchestrated with LangGraph.

### 2.1 Main Components
- **Frontend (React + Vite + Tailwind):** collects learner profile and displays generated plans and traces.
- **Backend (Node.js + Express + MongoDB):** REST API, persistence, and invocation bridge.
- **MAS Core (Python + LangGraph + Ollama):** multi-agent reasoning and tool usage.
- **Observability Layer (JSONL Traces):** agent-level logs with timestamps, prompts, tool calls, and outputs.

### 2.2 High-Level Design
- User submits a request via frontend.
- Backend validates input and stores run metadata in MongoDB.
- Backend triggers Python MAS execution (local process call).
- MAS runs 4-agent graph with typed global state.
- Final plan and logs are persisted locally and reflected in backend response.

Architecture and workflow diagrams are included in:
- `docs/diagrams/architecture_workflow.md`

---

## 3. Multi-Agent Architecture and Orchestration

### 3.1 Agent Roles and Responsibilities

1. **CoordinatorAgent**
   - Sanitizes/validates user goal.
   - Extracts assumptions and constraints.
   - Produces a safe, scoped objective for downstream agents.

2. **CurriculumAgent**
   - Uses local topic database by learner level.
   - Creates an 8-week progression with prerequisites and milestones.

3. **ResourceAgent**
   - Curates free resources aligned to weekly topics.
   - Uses a public free API (Wikipedia summary) for contextual grounding.

4. **AssessmentAgent**
   - Generates weekly quizzes, checkpoints, and final rubric.
   - Assembles final markdown plan and stores it as output artifact.

### 3.2 Orchestration Strategy
- Implemented using `StateGraph` (LangGraph) with sequential deterministic routing.
- Entry point: `coordinator`.
- Edges:
  - `coordinator -> curriculum -> resources -> assessment -> END`
- State type: `WorkflowState` (TypedDict) ensuring controlled key-value flow.

This design avoids role overlap, enforces explicit ownership per stage, and is easy to audit for grading.

---

## 4. Agent Design (Prompts, Constraints, Reasoning Strategy)

Each agent uses:
- a clear role persona,
- explicit task boundaries,
- compact output requirements,
- low-temperature local model settings for deterministic behavior.

### 4.1 CoordinatorAgent Design
- Persona: strict planning coordinator.
- Constraints:
  - reject unsafe prompt artifacts via sanitization tool.
  - keep assumptions concise and testable.
- Reasoning behavior:
  - convert user intent to objective + constraints for curriculum generation.

### 4.2 CurriculumAgent Design
- Persona: curriculum designer.
- Constraints:
  - align complexity to learner level.
  - preserve prerequisite order.
  - fit weekly hour constraints.
- Reasoning behavior:
  - derive week-by-week sequence and expected outcomes.

### 4.3 ResourceAgent Design
- Persona: educational curator.
- Constraints:
  - only free resources.
  - resource-topic relevance.
  - include diversity (docs, videos, practice).
- Reasoning behavior:
  - match each curriculum component to a concrete learning source.

### 4.4 AssessmentAgent Design
- Persona: assessment engineer.
- Constraints:
  - measurable weekly checks.
  - balanced practical and conceptual evaluation.
  - final rubric with objective criteria.
- Reasoning behavior:
  - produce formative + summative assessment flow.

---

## 5. Custom Tooling

Custom tools are implemented in `src/education_mas/tools.py` with type hints and docstrings.

### 5.1 Tool Inventory
- `sanitize_goal_text(goal: str) -> str`
  - Removes risky characters and bounds prompt length.
  - Used by CoordinatorAgent.

- `load_local_topics(learner_level: str) -> list[str]`
  - Reads local JSON knowledge base `data/education_topics.json`.
  - Used by CurriculumAgent.

- `fetch_wikipedia_summary(query: str) -> str`
  - Calls free Wikipedia REST API for topic context.
  - Used by ResourceAgent.

- `save_markdown_plan(run_id: str, content: str) -> str`
  - Writes generated final report to `outputs/`.
  - Used by AssessmentAgent.

### 5.2 Example Tool Usage Flow
- Input: `"Learn Python for data analysis in 8 weeks"`
- `sanitize_goal_text` ensures safe prompt string.
- `load_local_topics("beginner")` returns ordered topic list.
- `fetch_wikipedia_summary("Python data analysis")` returns contextual text.
- `save_markdown_plan` stores output file and returns artifact path.

---

## 6. State Management and Global Context Passing

State is represented by `WorkflowState` (`src/education_mas/state.py`) and includes:
- `run_id`
- learner inputs (`goal`, `learner_level`, `weekly_hours`)
- intermediate outputs (`coordinator_notes`, `curriculum_plan`, `resources`, `assessments`)
- artifact pointers (`final_output_path`)
- trace metadata

### 6.1 Why This Works
- Strongly typed shared state reduces accidental key mismatch.
- Every node returns only incremental updates.
- LangGraph merges state updates safely per transition.

### 6.2 Context-Loss Prevention
- Each agent receives prior outputs directly from state.
- No hidden memory outside graph state.
- Final node composes all previous artifacts into the final plan.

---

## 7. LLMOps / AgentOps Observability

Observability is implemented in `src/education_mas/observability.py` with JSONL logs:
- file path: `logs/<run_id>.jsonl`
- per event fields:
  - timestamp
  - run_id
  - agent
  - event_type (`llm_input`, `llm_output`, `tool_call`, `tool_output`)
  - payload

### 7.1 Benefits
- Enables debugging of failing runs.
- Supports accountability for tool invocation and outputs.
- Provides evidence for grading criteria on transparency.

### 7.2 Sample Trace Interpretation
- Coordinator tool call logged before model prompt.
- Curriculum output can be traced back to topic list source.
- Final output path logged as tool output in AssessmentAgent stage.

---

## 8. Evaluation and Testing Methodology

### 8.1 Group Testing Harness
- `pytest` suite for deterministic tests.
- `tests/evaluation_harness.py` with property-based testing (Hypothesis).

### 8.2 Individual Evaluation Requirement Mapping
Each member contributes assertions for their own agent and tool:
- Student A: sanitization safety and goal robustness tests.
- Student B: topic ordering/prerequisite consistency tests.
- Student C: resource validity and fallback behavior tests.
- Student D: rubric completeness and scoring consistency tests.

### 8.3 Implemented Tests
- `test_sanitize_goal_removes_unsafe_chars`
- `test_load_local_topics_returns_non_empty_list`
- `test_goal_sanitization_property` (property-based)

### 8.4 Reliability and Security Analysis
- Prompt sanitization reduces injection surface.
- Tool failures use recoverable output strings instead of crash propagation.
- Deterministic orchestration avoids agent role confusion.

---

## 9. MERN Integration Layer (for UI + Storage)

To satisfy full-stack demonstration requirements, the project includes:

### 9.1 Backend (Node + Express + MongoDB)
- REST endpoint to create MAS run request.
- Persists run metadata and status in MongoDB.
- Bridges to local Python MAS execution via child process.

### 9.2 Frontend (React + Vite + Tailwind)
- Form for goal, learner level, weekly hours.
- Trigger generation request.
- Display generated plan path and execution status.

### 9.3 Why MERN Helps in Demo
- Better usability than CLI-only workflow.
- Persistent execution records.
- Clear evidence of end-to-end system engineering.

---

## 10. Deployment and Execution (Local Only)

### 10.1 MAS Core
- `python -m src.education_mas.main --goal "..."`

### 10.2 Backend
- `cd backend`
- `npm install`
- `npm run dev`

### 10.3 Frontend
- `cd frontend`
- `npm install`
- `npm run dev`

All components run locally and do not require paid model APIs.

---

## 11. Individual Contribution Evidence

A contribution template is provided in:
- `docs/contributions.md`

Each student must include:
- Agent built
- Tool implemented
- Test/evaluation contribution
- Challenges faced and mitigations

---

## 12. Challenges, Trade-offs, and Improvements

### 12.1 Challenges
- Running local SLMs with constrained hardware.
- Keeping prompts compact enough for smaller models.
- Balancing deterministic workflow with flexible output quality.

### 12.2 Design Trade-offs
- Sequential graph is simpler and more transparent than parallel coordination.
- Lightweight API usage (Wikipedia) improves contextual grounding but introduces optional network dependency.

### 12.3 Future Enhancements
- Add retrieval over local course documents.
- Add model fallback strategy (`phi3`, `qwen`) by hardware profile.
- Add richer UI analytics (per-agent token/time metrics).

---

## 13. Conclusion

EduFlow-MAS demonstrates a complete local-first agentic architecture aligned to assignment constraints. The system includes:
- 4 distinct agents with clear delegation,
- custom tool usage beyond pure prompting,
- robust state handoff via typed global state,
- observability logs for AgentOps evidence,
- testing and evaluation harness with property-based checks,
- optional MERN wrapper for production-like interaction and persistence.

This provides a strong submission baseline for both technical depth and rubric alignment.
