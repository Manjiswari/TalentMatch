import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { Icon } from "../components/AppShell";
import StatCard from "../components/StatCard";

const API_BASE =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

const initialData = {
  resumes: 0,
  jobs: 0,
  screenings: 0,
  average: 0,
};

function Home() {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      const [resumes, jobs, screenings] =
        await Promise.allSettled([
          fetch(`${API_BASE}/api/resumes`).then((r) => r.json()),
          fetch(`${API_BASE}/api/job-descriptions`).then((r) =>
            r.json()
          ),
          fetch(`${API_BASE}/api/screenings`).then((r) =>
            r.json()
          ),
        ]);

      const screeningRows =
        screenings.status === "fulfilled"
          ? screenings.value.screenings || []
          : [];

      const scores = screeningRows
        .map((item) => Number(item.score))
        .filter(Number.isFinite);

      setData({
        resumes:
          resumes.status === "fulfilled"
            ? resumes.value.count ??
              resumes.value.resumes?.length ??
              0
            : 0,

        jobs:
          jobs.status === "fulfilled"
            ? jobs.value.count ??
              jobs.value.jobs?.length ??
              0
            : 0,

        screenings:
          screenings.status === "fulfilled"
            ? screenings.value.count ??
              screeningRows.length
            : 0,

        average: scores.length
          ? scores.reduce((a, b) => a + b, 0) / scores.length
          : 0,
      });

      setLoading(false);
    };

    loadDashboard();
  }, []);

  return (
    <div>

      {/* Hero */}
      <section className="relative overflow-hidden rounded-[28px] bg-[#111827] px-7 py-10 text-white shadow-xl sm:px-10 sm:py-14">

        <div className="absolute right-[-80px] top-[-100px] h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute bottom-[-120px] left-[35%] h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative z-10 max-w-3xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            Intelligent Talent Platform
          </div>

          <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-6xl">
            Turn candidate data
            <span className="block text-cyan-300">
              into better decisions.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Organize candidate profiles, transform job requirements into
            structured data, and let AI identify the strongest talent matches.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <NavLink
              to="/resumes"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-cyan-300"
            >
              Add Candidate
              <Icon name="arrow" size={16} />
            </NavLink>

            <NavLink
              to="/screenings"
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Open Match Engine
            </NavLink>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          label="Candidate Profiles"
          value={loading ? "—" : data.resumes}
          description="Profiles currently available in the system"
          icon="👤"
        />

        <StatCard
          label="Open Positions"
          value={loading ? "—" : data.jobs}
          description="Job requirements ready for matching"
          icon="◈"
        />

        <StatCard
          label="AI Evaluations"
          value={loading ? "—" : data.screenings}
          description="Candidate-role comparisons completed"
          icon="✦"
        />

        <StatCard
          label="Match Average"
          value={
            loading
              ? "—"
              : data.average
              ? `${data.average.toFixed(1)}/10`
              : "—"
          }
          description="Average score across completed evaluations"
          icon="◎"
        />
      </section>

      {/* Workspace */}
      <section className="mt-7">

        <div className="mb-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-600">
            Workspace
          </p>

          <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-900">
            Recruitment tools
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">

          <NavLink
            to="/resumes"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-cyan-300">
              <Icon name="resume" size={21} />
            </div>

            <h3 className="mt-5 text-lg font-black text-slate-900">
              Candidate Pool
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Upload resumes and maintain structured candidate profiles.
            </p>

            <span className="mt-5 block text-xs font-black text-cyan-600">
              Manage candidates →
            </span>
          </NavLink>

          <NavLink
            to="/job-descriptions"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Icon name="briefcase" size={21} />
            </div>

            <h3 className="mt-5 text-lg font-black text-slate-900">
              Open Roles
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Convert raw job descriptions into structured hiring criteria.
            </p>

            <span className="mt-5 block text-xs font-black text-cyan-600">
              Configure roles →
            </span>
          </NavLink>

          <NavLink
            to="/screenings"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Icon name="screening" size={21} />
            </div>

            <h3 className="mt-5 text-lg font-black text-slate-900">
              Match Engine
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Compare candidates against roles and review AI-generated scores.
            </p>

            <span className="mt-5 block text-xs font-black text-cyan-600">
              Evaluate candidates →
            </span>
          </NavLink>

        </div>
      </section>
    </div>
  );
}

export default Home;