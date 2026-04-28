export default function CurriculumPage() {
  return (
    <section className="space-y-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div>
        <h1 className="text-2xl font-bold">Curriculum Agent</h1>
        <p className="text-sm text-slate-300">8-week plan generation using learner level and local knowledge base.</p>
      </div>

      <div className="rounded-md border border-slate-700 bg-slate-950 p-4">
        <h3 className="mb-3 font-semibold">Curriculum Planning Interface</h3>
        <p className="text-sm text-slate-300 mb-4">
          This agent analyzes the learner's goal and level to create a structured 8-week curriculum.
        </p>

        <div className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Learning Goal</label>
            <textarea
              className="w-full rounded-md border border-slate-700 bg-slate-950 p-2 text-sm"
              placeholder="Enter the learning objective..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1">Current Level</label>
              <select className="w-full rounded-md border border-slate-700 bg-slate-950 p-2 text-sm">
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Weekly Hours</label>
              <input
                className="w-full rounded-md border border-slate-700 bg-slate-950 p-2 text-sm"
                type="number"
                min={1}
                placeholder="8"
              />
            </div>
          </div>

          <button className="rounded-md bg-green-600 px-4 py-2 text-sm font-semibold hover:bg-green-700">
            Generate Curriculum
          </button>
        </div>
      </div>

      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Agent Files</div>
        <div className="text-slate-300">
          - src/education_mas/agents.py (CurriculumAgent class)
        </div>
        <div className="text-slate-300">
          - data/education_topics.json (knowledge base)
        </div>
        <div className="text-slate-300">
          - src/education_mas/tools.py (prerequisite mapper tool)
        </div>
        <div className="text-slate-300">
          - tests/test_tools.py
        </div>
      </div>

      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Sample Curriculum Output</div>
        <div className="text-slate-300 space-y-1">
          <div>Week 1: Python Basics - Variables, Data Types, Basic Operations</div>
          <div>Week 2: Control Structures - Loops, Conditionals, Functions</div>
          <div>Week 3: Data Structures - Lists, Dictionaries, Sets</div>
          <div>Week 4: File I/O and Error Handling</div>
          <div>Week 5: Introduction to NumPy and Pandas</div>
          <div>Week 6: Data Analysis with Pandas</div>
          <div>Week 7: Data Visualization with Matplotlib</div>
          <div>Week 8: Final Project and Review</div>
        </div>
      </div>
    </section>
  );
}