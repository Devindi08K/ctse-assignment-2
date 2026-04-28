export default function ResourcePage() {
  return (
    <section className="space-y-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div>
        <h1 className="text-2xl font-bold">Resource Agent</h1>
        <p className="text-sm text-slate-300">Free resource curation and contextual grounding from public API.</p>
      </div>

      <div className="rounded-md border border-slate-700 bg-slate-950 p-4">
        <h3 className="mb-3 font-semibold">Resource Discovery Interface</h3>
        <p className="text-sm text-slate-300 mb-4">
          This agent finds and curates free learning resources for each curriculum topic.
        </p>

        <div className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Topic</label>
            <input
              className="w-full rounded-md border border-slate-700 bg-slate-950 p-2 text-sm"
              placeholder="Enter a learning topic..."
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1">Resource Type</label>
              <select className="w-full rounded-md border border-slate-700 bg-slate-950 p-2 text-sm">
                <option value="tutorial">Tutorial</option>
                <option value="video">Video</option>
                <option value="documentation">Documentation</option>
                <option value="exercise">Exercise</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Difficulty Level</label>
              <select className="w-full rounded-md border border-slate-700 bg-slate-950 p-2 text-sm">
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold hover:bg-blue-700">
            Find Resources
          </button>
        </div>
      </div>

      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Agent Files</div>
        <div className="text-slate-300">
          - src/education_mas/agents.py (ResourceAgent class)
        </div>
        <div className="text-slate-300">
          - src/education_mas/tools.py (wiki resource tool)
        </div>
        <div className="text-slate-300">
          - logs/*.jsonl (observability logs)
        </div>
      </div>

      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Sample Resources Found</div>
        <div className="text-slate-300 space-y-2">
          <div className="border-l-2 border-blue-500 pl-3">
            <div className="font-medium">Python Official Tutorial</div>
            <div className="text-xs">docs.python.org/tutorial - Free official documentation</div>
          </div>
          <div className="border-l-2 border-green-500 pl-3">
            <div className="font-medium">Codecademy Python Course</div>
            <div className="text-xs">codecademy.com/learn/learn-python-3 - Interactive learning</div>
          </div>
          <div className="border-l-2 border-purple-500 pl-3">
            <div className="font-medium">freeCodeCamp Python Tutorial</div>
            <div className="text-xs">youtube.com/watch?v=rfscVS0vtbw - Video tutorial series</div>
          </div>
        </div>
      </div>
    </section>
  );
}