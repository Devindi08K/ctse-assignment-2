import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import CoordinatorPage from "./CoordinatorPage";
import CurriculumPage from "./CurriculumPage";
import ResourcePage from "./ResourcePage";
import AssessmentPage from "./AssessmentPage";

const API_BASE = "http://localhost:4000/api";

function Layout() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto max-w-4xl space-y-4">
        <nav className="flex flex-wrap gap-2 text-sm">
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
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/coordinator" replace />} />
          <Route path="/coordinator" element={<CoordinatorPage />} />
          <Route path="/curriculum" element={<CurriculumPage />} />
          <Route path="/resource" element={<ResourcePage />} />
          <Route path="/assessment" element={<AssessmentPage />} />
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
