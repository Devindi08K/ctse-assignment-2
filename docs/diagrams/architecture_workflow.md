# Architecture and Workflow Diagrams

## 1) System Architecture (MERN + MAS)

```mermaid
flowchart LR
    U[User] --> F[Frontend - React Vite Tailwind]
    F -->|POST /api/runs| B[Backend - Express API]
    B --> M[(MongoDB)]
    B --> P[Python MAS Runner]
    P --> G[LangGraph Orchestrator]
    G --> A1[CoordinatorAgent]
    G --> A2[CurriculumAgent]
    G --> A3[ResourceAgent]
    G --> A4[AssessmentAgent]
    A1 --> T1[Tool: sanitize_goal_text]
    A2 --> T2[Tool: load_local_topics]
    A3 --> T3[Tool: fetch_wikipedia_summary]
    A4 --> T4[Tool: save_markdown_plan]
    A4 --> O[(outputs/ plan.md)]
    G --> L[(logs/ run_id.jsonl)]
    B -->|GET run result| F
    F --> U
```

## 2) Agent Workflow (LangGraph State Flow)

```mermaid
flowchart TD
    S[Start: WorkflowState input] --> C[CoordinatorAgent]
    C --> C2[Update state: goal + coordinator_notes]
    C2 --> CU[CurriculumAgent]
    CU --> CU2[Update state: curriculum_plan]
    CU2 --> R[ResourceAgent]
    R --> R2[Update state: resources]
    R2 --> A[AssessmentAgent]
    A --> A2[Update state: assessments + final_output_path]
    A2 --> E[END]
```

## 3) Sequence Diagram (Request to Output)

```mermaid
sequenceDiagram
    participant User
    participant UI as React Frontend
    participant API as Express Backend
    participant PY as Python MAS
    participant LG as LangGraph
    participant DB as MongoDB

    User->>UI: Submit goal/level/hours
    UI->>API: POST /api/runs
    API->>DB: Save run(status=queued)
    API->>PY: Start local workflow
    PY->>LG: invoke(initial_state)
    LG-->>PY: final_state + output path
    PY-->>API: run completed
    API->>DB: Update run(status=done, artifacts)
    UI->>API: GET /api/runs/:id
    API-->>UI: final result
    UI-->>User: Display plan details
```
