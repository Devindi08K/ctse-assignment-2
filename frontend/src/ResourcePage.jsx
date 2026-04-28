export default function ResourcePage() {
  return (
    <section className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-semibold">Resource Agent</h2>
      <p className="text-slate-300">Free resource curation and contextual grounding from public API.</p>
      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Files</div>
        <div className="text-slate-300">
          - src/education_mas/resource.py<br/>
          - src/education_mas/tools.py (fetch_wikipedia_summary)<br/>
          - logs/*.jsonl
        </div>
      </div>
      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Responsibilities</div>
        <div className="text-slate-300">
          - Curate free learning resources<br/>
          - Fetch contextual information from Wikipedia<br/>
          - Provide official docs, videos, and practice sites
        </div>
      </div>
    </section>
  );
}