export default function AssessmentPage() {
  return (
    <section className="space-y-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div>
        <h1 className="text-2xl font-bold">Assessment Agent</h1>
        <p className="text-sm text-slate-300">Quiz/rubric generation and final report artifact writing.</p>
      </div>

      <div className="rounded-md border border-slate-700 bg-slate-950 p-4">
        <h3 className="mb-3 font-semibold">Assessment Creation Interface</h3>
        <p className="text-sm text-slate-300 mb-4">
          This agent generates quizzes, rubrics, and final assessment reports for learning milestones.
        </p>

        <div className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Assessment Topic</label>
            <input
              className="w-full rounded-md border border-slate-700 bg-slate-950 p-2 text-sm"
              placeholder="Enter the topic to assess..."
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm mb-1">Assessment Type</label>
              <select className="w-full rounded-md border border-slate-700 bg-slate-950 p-2 text-sm">
                <option value="quiz">Quiz</option>
                <option value="project">Project</option>
                <option value="exam">Exam</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Difficulty</label>
              <select className="w-full rounded-md border border-slate-700 bg-slate-950 p-2 text-sm">
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Question Count</label>
              <input
                className="w-full rounded-md border border-slate-700 bg-slate-950 p-2 text-sm"
                type="number"
                min={1}
                max={20}
                placeholder="5"
              />
            </div>
          </div>

          <button className="rounded-md bg-purple-600 px-4 py-2 text-sm font-semibold hover:bg-purple-700">
            Generate Assessment
          </button>
        </div>
      </div>

      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Agent Files</div>
        <div className="text-slate-300">
          - src/education_mas/agents.py (AssessmentAgent class)
        </div>
        <div className="text-slate-300">
          - src/education_mas/tools.py (rubric generator tool, output writer tool)
        </div>
        <div className="text-slate-300">
          - outputs/*.md (generated reports)
        </div>
      </div>

      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Sample Assessment Questions</div>
        <div className="text-slate-300 space-y-3">
          <div className="border-l-2 border-purple-500 pl-3">
            <div className="font-medium">Multiple Choice: What is a variable in Python?</div>
            <div className="text-xs mt-1">
              a) A type of loop<br/>
              b) A container for storing data values<br/>
              c) A mathematical function<br/>
              d) A file extension
            </div>
          </div>
          <div className="border-l-2 border-purple-500 pl-3">
            <div className="font-medium">Coding Exercise: Write a function that calculates the factorial of a number</div>
            <div className="text-xs mt-1 bg-slate-800 p-2 rounded">
              def factorial(n):<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;# Your code here<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;return result
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}