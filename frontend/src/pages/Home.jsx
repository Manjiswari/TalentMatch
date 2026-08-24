import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { Icon } from "../components/AppShell";
import StatCard from "../components/StatCard";

const API_BASE =
  import.meta.env.VITE_BACKEND_URL ||
  "http://localhost:3000";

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
      const [
        resumes,
        jobs,
        screenings,
      ] = await Promise.allSettled([
        fetch(`${API_BASE}/api/resumes`).then((r) =>
          r.json()
        ),
        fetch(
          `${API_BASE}/api/job-descriptions`
        ).then((r) => r.json()),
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
          ? scores.reduce(
              (a, b) => a + b,
              0
            ) / scores.length
          : 0,
      });

      setLoading(false);
    };

    loadDashboard();
  }, []);

  return (
    <div className="mx-auto max-w-7xl">

      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 p-7 text-white shadow-xl shadow-indigo-100 sm:p-10">

        <div className="relative z-10 max-w-2xl">

          <span className="rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest">
            AI Resume Scanner
          </span>

          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
            Find the right candidate faster.
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
            Upload resumes, analyze job descriptions, and use AI-powered screening to discover the strongest matches.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">

            <NavLink
              to="/resumes"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-600 transition hover:bg-indigo-50"
            >
              Upload Resume
              <Icon name="arrow" size={16} />
            </NavLink>

            <NavLink
              to="/screenings"
              className="rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              Start Screening
            </NavLink>

          </div>

        </div>

      </section>

      {/* Stats */}
      <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          label="Total Resumes"
          value={
            loading ? "—" : data.resumes
          }
          description="Candidates in your resume library"
          icon="📄"
        />

        <StatCard
          label="Job Descriptions"
          value={
            loading ? "—" : data.jobs
          }
          description="Roles available for matching"
          icon="💼"
        />

        <StatCard
          label="AI Screenings"
          value={
            loading ? "—" : data.screenings
          }
          description="Candidate evaluations completed"
          icon="✨"
        />

        <StatCard
          label="Average Score"
          value={
            loading
              ? "—"
              : data.average
              ? `${data.average.toFixed(1)}/10`
              : "—"
          }
          description="Average candidate match score"
          icon="🎯"
        />

      </section>

      {/* Quick actions */}
      <section className="mt-7 grid gap-5 lg:grid-cols-3">

        <NavLink
          to="/resumes"
          className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-xl">
            📄
          </div>

          <h2 className="mt-5 font-bold text-slate-900">
            Manage Resumes
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            Upload and manage candidate resumes in one place.
          </p>

          <p className="mt-4 text-xs font-bold text-indigo-600">
            Go to resumes →
          </p>
        </NavLink>

        <NavLink
          to="/job-descriptions"
          className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-xl">
            💼
          </div>

          <h2 className="mt-5 font-bold text-slate-900">
            Create Job Description
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            Analyze job requirements and turn them into structured signals.
          </p>

          <p className="mt-4 text-xs font-bold text-indigo-600">
            Manage jobs →
          </p>
        </NavLink>

        <NavLink
          to="/screenings"
          className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-xl">
            ✨
          </div>

          <h2 className="mt-5 font-bold text-slate-900">
            AI Screening
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            Compare resumes against job descriptions using AI.
          </p>

          <p className="mt-4 text-xs font-bold text-indigo-600">
            Start screening →
          </p>
        </NavLink>

      </section>

    </div>
  );
}

export default Home;