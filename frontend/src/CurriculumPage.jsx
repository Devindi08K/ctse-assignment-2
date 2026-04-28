export default function CurriculumPage() {
  return (
    <section className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-semibold">Curriculum Agent</h2>
      <p className="text-slate-300">8-week plan generation using learner level and local knowledge base.</p>
      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Files</div>
        <div className="text-slate-300">
          - src/education_mas/curriculum.py<br/>
          - data/education_topics.json<br/>
          - tests/test_tools.py
        </div>
      </div>
      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Responsibilities</div>
        <div className="text-slate-300">
          - Create topic sequences from learner profiles<br/>
          - Load and filter topics from local database<br/>
          - Generate 8-week plans with objectives and prerequisites
        </div>
      </div>
    </section>
  );
}