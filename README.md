# Education Multi-Agent System (Local, Zero-Cost)

This project is a **locally hosted Multi-Agent System (MAS)** for education planning, built for CTSE Assignment 2.

It uses:
- **Ollama** (local SLMs only)
- **LangGraph** for orchestration
- **Custom Python tools** for file IO, API calls, and validation
- **Structured state passing** between agents
- **JSONL tracing logs** for observability

## Problem Domain

Given a learner profile and goal, the system creates a personalized study plan:
1. Clarifies learning objective and constraints
2. Builds a topic sequence
3. Finds supporting learning resources
4. Generates assessments and milestones

## Multi-Agent Architecture

Agents in pipeline:
1. `CoordinatorAgent`
2. `CurriculumAgent`
3. `ResourceAgent`
4. `AssessmentAgent`

Global state is passed through every node using a typed `WorkflowState`.

## Setup

1. Install Python 3.11+
2. Install Ollama and pull a model:

```bash
ollama pull llama3:8b
```

3. Create virtual environment and install deps:

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

## Run

```bash
python -m src.education_mas.main --goal "Learn Python for data analysis in 8 weeks" --level "beginner" --hours 8
```

Outputs:
- Final plan in `outputs/`
- Trace log in `logs/`

## Tests / Evaluation Harness

Run all:

```bash
pytest -q
```

Run evaluation script:

```bash
python -m tests.evaluation_harness
```

## Team Contribution Mapping (for assignment)

Each student can claim one agent + one tool:
- Student A: Coordinator + input validation tool
- Student B: Curriculum + prerequisite mapper tool
- Student C: Resource + wiki resource tool
- Student D: Assessment + rubric generator tool

Add your names in `docs/contributions.md`.

## MERN Wrapper (Frontend + Backend)

This repository also includes a MERN wrapper to present and persist MAS runs.

- Frontend: `frontend/` (React + Vite + Tailwind)
- Backend: `backend/` (Express + MongoDB)

### Backend setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`  
Backend URL: `http://localhost:4000`

## Report and Demo Assets

- Technical report draft: `docs/technical_report_draft.md`
- Architecture/workflow diagrams: `docs/diagrams/architecture_workflow.md`
- 4-5 minute demo script: `docs/demo_script_4_5_min.md`
