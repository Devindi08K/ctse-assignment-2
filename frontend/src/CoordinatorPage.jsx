export default function CoordinatorPage() {
  return (
    <section className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-semibold">Coordinator Agent</h2>
      <p className="text-slate-300">Prompt design, constraints, and safety checks for incoming goals.</p>
      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Files</div>
        <div className="text-slate-300">
          - src/education_mas/coordinator.py<br/>
          - src/education_mas/tools.py (sanitize_goal_text)<br/>
          - tests/evaluation_harness.py
        </div>
      </div>
      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Responsibilities</div>
        <div className="text-slate-300">
          - Validate and refine learner objectives<br/>
          - Apply safety checks and sanitization<br/>
          - Generate planning constraints and assumptions
        </div>
      </div>
    </section>
  );
}
        <div className="text-slate-300">
          - tests/evaluation_harness.py
        </div>
      </div>
    </section>
  );
}