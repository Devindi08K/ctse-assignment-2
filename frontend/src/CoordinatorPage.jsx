import { useState } from "react";

const API_BASE = "http://localhost:4000/api";

export default function CoordinatorPage() {
  const [goal, setGoal] = useState("Learn Python for data analysis in 8 weeks");
  const [learnerLevel, setLearnerLevel] = useState("beginner");
  const [weeklyHours, setWeeklyHours] = useState(8);
  const [runId, setRunId] = useState("");
  const [status, setStatus] = useState("");
  const [outputPath, setOutputPath] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function createRun() {
    setLoading(true);
    setError("");
    setOutputPath("");
    setStatus("");
    try {
      const response = await fetch(`${API_BASE}/runs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal, learnerLevel, weeklyHours })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to create run");
      setRunId(data.runId);
      setStatus(data.status);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  async function refreshRun() {
    if (!runId) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE}/runs/${runId}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to fetch run");
      setStatus(data.status);
      setOutputPath(data.outputPath || "");
      setError(data.error || "");
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div>
        <h1 className="text-2xl font-bold">Coordinator Agent</h1>
        <p className="text-sm text-slate-300">Prompt design, constraints, and safety checks for incoming goals.</p>
      </div>

      <div className="space-y-3">
        <label className="block text-sm">Goal</label>
        <textarea
          className="w-full rounded-md border border-slate-700 bg-slate-950 p-2"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          rows={3}
        />
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm">Learner Level</label>
            <select
              className="w-full rounded-md border border-slate-700 bg-slate-950 p-2"
              value={learnerLevel}
              onChange={(e) => setLearnerLevel(e.target.value)}
            >
              <option value="beginner">beginner</option>
              <option value="intermediate">intermediate</option>
            </select>
          </div>
          <div>
            <label className="block text-sm">Weekly Hours</label>
            <input
              className="w-full rounded-md border border-slate-700 bg-slate-950 p-2"
              type="number"
              min={1}
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(Number(e.target.value))}
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          disabled={goal.trim().length <= 3 || weeklyHours <= 0 || loading}
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold disabled:opacity-50"
          onClick={createRun}
        >
          Create Run
        </button>
        <button
          disabled={!runId || loading}
          className="rounded-md border border-slate-600 px-4 py-2 text-sm font-semibold disabled:opacity-50"
          onClick={refreshRun}
        >
          Refresh Status
        </button>
      </div>

      <section className="space-y-2 rounded-md border border-slate-800 bg-slate-950 p-3 text-sm">
        <div>Run ID: {runId || "N/A"}</div>
        <div>Status: {status || "N/A"}</div>
        <div>Output Path: {outputPath || "N/A"}</div>
        {error ? <div className="text-rose-400">Error: {error}</div> : null}
      </section>

      <div className="rounded-md border border-slate-700 bg-slate-950 p-3 text-sm">
        <div className="mb-2 font-semibold">Agent Files</div>
        <div className="text-slate-300">
          - src/education_mas/agents.py (CoordinatorAgent class)
        </div>
        <div className="text-slate-300">
          - src/education_mas/tools.py (input validation tool)
        </div>
        <div className="text-slate-300">
          - tests/evaluation_harness.py
        </div>
      </div>
    </section>
  );
}