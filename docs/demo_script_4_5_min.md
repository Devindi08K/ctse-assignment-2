# 4-5 Minute Demo Script (Rubric-Aligned)

## Target Duration
- 4 minutes 30 seconds (safe within 5-minute cap)

## 0:00 - 0:30 | Intro and Problem
"We built **EduFlow-MAS**, a local multi-agent system in the education domain.  
Given a learner goal, level, and weekly time budget, it generates a complete study plan with curriculum, resources, and assessments.  
The full system runs locally using Ollama and does not require paid APIs."

## 0:30 - 1:10 | Architecture Overview
"This is our architecture diagram.  
Frontend is React + Vite + Tailwind, backend is Express with MongoDB, and the core MAS is Python LangGraph with Ollama.  
The backend triggers the MAS workflow, stores execution records, and returns final artifacts to the UI."

Show:
- `docs/diagrams/architecture_workflow.md` (architecture graph)

## 1:10 - 2:00 | Multi-Agent Workflow
"Our LangGraph workflow has four distinct agents:
1) Coordinator - validates and scopes the goal
2) Curriculum - creates an 8-week structured plan
3) Resource - curates free learning materials
4) Assessment - generates quizzes, milestones, and rubric.

Each agent has a dedicated prompt and tool usage.  
State is passed through a typed global object called `WorkflowState`."

Show:
- `src/education_mas/graph.py`
- `src/education_mas/state.py`

## 2:00 - 2:45 | Tooling + State + Observability
"We implemented custom Python tools:
- input sanitization,
- local topic loading from JSON,
- Wikipedia summary lookup,
- output plan persistence.

Every tool call and model interaction is logged to JSONL for observability.  
This gives us traceability for AgentOps and debugging."

Show:
- `src/education_mas/tools.py`
- `src/education_mas/observability.py`
- sample log file in `logs/`

## 2:45 - 3:35 | Live Run
"Now we run the system with this goal:  
'Learn Python for data analysis in 8 weeks'."

Run:
- `python -m src.education_mas.main --goal "Learn Python for data analysis in 8 weeks" --level "beginner" --hours 8`

Then show:
- generated file in `outputs/`
- key sections inside the output (goal, curriculum, resources, assessments)

## 3:35 - 4:10 | Testing and Evaluation
"For evaluation, we added automated tests and a property-based test harness.  
This validates tool security constraints and basic functional reliability."

Run:
- `python -m pytest -q`
- `python -m tests.evaluation_harness`

## 4:10 - 4:30 | Individual Contributions + Closing
"Each team member implemented one agent, one tool, and contributed test assertions for their own component.  
This mapping and challenge notes are documented in `docs/contributions.md`.  
Our submission satisfies local execution, multi-agent orchestration, tooling, state management, observability, and testing requirements."

---

## Presenter Tips
- Keep terminal font large and zoomed.
- Pre-open key files in tabs to avoid delays.
- Do not exceed 5 minutes.
