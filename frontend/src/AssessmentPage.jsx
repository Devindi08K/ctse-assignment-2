export default function AssessmentPage() {
  return (
    <section className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-semibold">Assessment Agent</h2>
      <p className="text-slate-300">Quiz/rubric generation and final report artifact writing.</p>
      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Files</div>
        <div className="text-slate-300">
          - src/education_mas/assessment.py<br/>
          - src/education_mas/tools.py (save_markdown_plan)<br/>
          - outputs/*.md
        </div>
      </div>
      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Responsibilities</div>
        <div className="text-slate-300">
          - Generate weekly quizzes and mini-projects<br/>
          - Create final rubrics and milestones<br/>
          - Export final study plan reports
        </div>
      </div>
    </section>
  );
}