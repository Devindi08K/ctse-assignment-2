import { useMemo, useState } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import CoordinatorPage from "./CoordinatorPage";
import CurriculumPage from "./CurriculumPage";
import ResourcePage from "./ResourcePage";
import AssessmentPage from "./AssessmentPage";

const API_BASE = "http://localhost:4000/api";

function MainDashboard() {
  const [goal, setGoal] = useState("Learn Python for data analysis in 8 weeks");
  const [learnerLevel, setLearnerLevel] = useState("beginner");
  const [weeklyHours, setWeeklyHours] = useState(8);
  const [runId, setRunId] = useState("");
  const [status, setStatus] = useState("");
  const [outputPath, setOutputPath] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const canSubmit = useMemo(() => goal.trim().length > 3 && weeklyHours > 0, [goal, weeklyHours]);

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
    <div className="space-y-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div>
        <h1 className="text-2xl font-bold">EduFlow MAS (MERN + Local SLM)</h1>
        <p className="text-sm text-slate-300">Main page for running MAS and checking outputs.</p>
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
          disabled={!canSubmit || loading}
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
    </div>
  );
}

function Layout() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto max-w-4xl space-y-4">
        <nav className="flex flex-wrap gap-2 text-sm">
          <Link className="rounded-md border border-slate-700 px-3 py-1 hover:bg-slate-800" to="/dashboard">
            Main
          </Link>
          <Link className="rounded-md border border-slate-700 px-3 py-1 hover:bg-slate-800" to="/coordinator">
            Coordinator
          </Link>
          <Link className="rounded-md border border-slate-700 px-3 py-1 hover:bg-slate-800" to="/curriculum">
            Curriculum
          </Link>
          <Link className="rounded-md border border-slate-700 px-3 py-1 hover:bg-slate-800" to="/resource">
            Resource
          </Link>
          <Link className="rounded-md border border-slate-700 px-3 py-1 hover:bg-slate-800" to="/assessment">
            Assessment
          </Link>
          <Link className="rounded-md border border-indigo-700 px-3 py-1 hover:bg-indigo-900/40" to="/rubric-status">
            Rubric Status
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<MainDashboard />} />
          <Route path="/coordinator" element={<CoordinatorPage />} />
          <Route path="/curriculum" element={<CurriculumPage />} />
          <Route path="/resource" element={<ResourcePage />} />
          <Route path="/assessment" element={<AssessmentPage />} />
          <Route
            path="/rubric-status"
            element={
              <section className="space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-6 text-sm">
                <h2 className="text-xl font-semibold">Assignment Completion Snapshot</h2>
                <div>- Multi-agent orchestration (4 agents): Done</div>
                <div>- Tool usage (custom Python tools): Done</div>
                <div>- State management (typed global state): Done</div>
                <div>- Observability (JSONL tracing): Done</div>
                <div>- Testing/evaluation harness: Done (extend per-member assertions)</div>
                <div>- Demo video: Pending (you need to record 4-5 minute video)</div>
                <div>- Final report formatting and team names: Pending (fill placeholders)</div>
                <div>- Individual proof in contributions sheet: Pending (must be completed by all 4 members)</div>
              </section>
            }
          />
        </Routes>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
