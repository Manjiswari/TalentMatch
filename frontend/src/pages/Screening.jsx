import { useEffect, useState } from "react";
import ScoreBadge from "../components/ScoreBadge";

const API_BASE =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

const SCREENING_API = API_BASE + "/api/screenings";
const RESUME_API = API_BASE + "/api/resumes";
const JD_API = API_BASE + "/api/job-descriptions";

function Screenings() {
  const [screenings, setScreenings] = useState([]);
  const [resumes, setResumes] = useState([]);
  const [jobs, setJobs] = useState([]);

  const [resumeId, setResumeId] = useState("");
  const [jdId, setJdId] = useState("");
  const [filterResumeId, setFilterResumeId] = useState("");
  const [filterJdId, setFilterJdId] = useState("");

  const [selectedScreening, setSelectedScreening] =
    useState(null);

  const [editScore, setEditScore] = useState("");
  const [editReason, setEditReason] = useState("");

  const [loading, setLoading] = useState(false);
  const [batchLoading, setBatchLoading] = useState(false);
  const [batchProgress, setBatchProgress] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchResumes();
    fetchJobs();
    fetchScreenings();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await fetch(RESUME_API);
      const data = await response.json();
      setResumes(data.resumes || []);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchJobs = async () => {
    try {
      const response = await fetch(JD_API);
      const data = await response.json();
      setJobs(data.jobs || []);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchScreenings = async () => {
    try {
      const response = await fetch(SCREENING_API);
      const data = await response.json();
      setScreenings(data.screenings || []);
    } catch (error) {
      console.error(error);
      setMessage("Unable to load evaluation results");
    }
  };

  const filteredScreenings = screenings
    .filter((screening) => {
      const matchesResume =
        !filterResumeId ||
        String(screening.resume_id) === filterResumeId;

      const matchesJob =
        !filterJdId ||
        String(screening.jd_id) === filterJdId;

      return matchesResume && matchesJob;
    })
    .sort(
      (a, b) => Number(b.score) - Number(a.score)
    );

  const screenAllUnscreened = async () => {
    if (!jdId) {
      setMessage("Choose a hiring target first");
      return;
    }

    const screenedResumeIds = new Set(
      screenings
        .filter(
          (screening) =>
            String(screening.jd_id) === String(jdId)
        )
        .map((screening) =>
          String(screening.resume_id)
        )
    );

    const pendingResumes = resumes.filter(
      (resume) =>
        !screenedResumeIds.has(String(resume.id))
    );

    if (pendingResumes.length === 0) {
      setMessage(
        "Every candidate has already been evaluated for this role"
      );
      return;
    }

    setBatchLoading(true);

    setBatchProgress({
      completed: 0,
      total: pendingResumes.length,
      failed: 0,
    });

    setMessage("");

    let failed = 0;

    for (
      let index = 0;
      index < pendingResumes.length;
      index += 1
    ) {
      try {
        const response = await fetch(SCREENING_API, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            resume_id: Number(
              pendingResumes[index].id
            ),
            jd_id: Number(jdId),
          }),
        });

        if (!response.ok) {
          failed += 1;
        }
      } catch (error) {
        console.error(error);
        failed += 1;
      }

      setBatchProgress({
        completed: index + 1,
        total: pendingResumes.length,
        failed,
      });
    }

    await fetchScreenings();

    setBatchLoading(false);

    setMessage(
      failed
        ? `Evaluation completed with ${failed} failure(s)`
        : `${pendingResumes.length} candidate(s) evaluated successfully`
    );
  };

  const createScreening = async () => {
    if (!resumeId || !jdId) {
      setMessage(
        "Choose both a candidate and a hiring target"
      );
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(SCREENING_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resume_id: Number(resumeId),
          jd_id: Number(jdId),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Evaluation failed"
        );
      }

      setMessage("AI candidate evaluation completed");
      setSelectedScreening(data.screening);

      fetchScreenings();
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const viewScreening = async (id) => {
    try {
      const response = await fetch(
        `${SCREENING_API}/${id}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to open evaluation"
        );
      }

      setSelectedScreening(data.screening);
      setEditScore(data.screening.score);
      setEditReason(data.screening.reason);
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    }
  };

  const updateScreening = async () => {
    if (!selectedScreening) return;

    try {
      const response = await fetch(
        `${SCREENING_API}/${selectedScreening.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            score: Number(editScore),
            reason: editReason,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Could not update evaluation"
        );
      }

      setSelectedScreening(data.screening);
      setMessage("Evaluation updated");

      fetchScreenings();
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    }
  };

  const deleteScreening = async (id) => {
    if (!window.confirm("Remove this evaluation?")) {
      return;
    }

    try {
      const response = await fetch(
        `${SCREENING_API}/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Could not remove evaluation"
        );
      }

      setMessage("Evaluation removed");

      if (selectedScreening?.id === id) {
        setSelectedScreening(null);
      }

      fetchScreenings();
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    }
  };

  return (
    <div>

      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-600">
          AI Evaluation
        </p>

        <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Match Engine
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
          Evaluate how closely a candidate profile matches the requirements
          of a selected role.
        </p>
      </div>

      {/* Evaluation setup */}
      <div className="mb-8 rounded-2xl bg-slate-900 p-6 text-white shadow-xl sm:p-8">

        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
            Evaluation setup
          </p>

          <h2 className="mt-2 text-2xl font-black">
            Choose a candidate and target role
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
              Candidate
            </label>

            <select
              value={resumeId}
              onChange={(e) =>
                setResumeId(e.target.value)
              }
              className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-3 text-sm text-white outline-none focus:border-cyan-300"
            >
              <option value="" className="text-black">
                Choose candidate
              </option>

              {resumes.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                  className="text-black"
                >
                  {item.resume?.name ||
                    `Candidate #${item.id}`}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
              Target role
            </label>

            <select
              value={jdId}
              onChange={(e) =>
                setJdId(e.target.value)
              }
              className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-3 text-sm text-white outline-none focus:border-cyan-300"
            >
              <option value="" className="text-black">
                Choose role
              </option>

              {jobs.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                  className="text-black"
                >
                  {item.job_description?.title ||
                    `Role #${item.id}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">

          <button
            onClick={createScreening}
            disabled={loading || batchLoading}
            className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-black text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
          >
            {loading
              ? "Evaluating..."
              : "Evaluate Candidate"}
          </button>

          <button
            onClick={screenAllUnscreened}
            disabled={
              !jdId ||
              loading ||
              batchLoading
            }
            className="rounded-xl border border-white/15 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/15 disabled:opacity-50"
          >
            {batchLoading
              ? "Running batch..."
              : "Evaluate Remaining"}
          </button>
        </div>

        {batchProgress && (
          <div className="mt-5">
            <div className="mb-2 flex justify-between text-xs font-bold text-slate-400">
              <span>Batch progress</span>

              <span>
                {batchProgress.completed}/
                {batchProgress.total}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all"
                style={{
                  width: `${
                    (batchProgress.completed /
                      batchProgress.total) *
                    100
                  }%`,
                }}
              />
            </div>
          </div>
        )}

        {message && (
          <p className="mt-5 rounded-xl bg-white/10 p-3 text-sm text-slate-300">
            {message}
          </p>
        )}
      </div>

      {/* Results */}
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Evaluation history
            </p>

            <h2 className="mt-1 text-xl font-black text-slate-900">
              Candidate matches
            </h2>
          </div>

          <div className="mb-5 grid gap-3 sm:grid-cols-2">

            <select
              value={filterResumeId}
              onChange={(e) =>
                setFilterResumeId(e.target.value)
              }
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
            >
              <option value="">
                Every candidate
              </option>

              {resumes.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.resume?.name ||
                    `Candidate #${item.id}`}
                </option>
              ))}
            </select>

            <select
              value={filterJdId}
              onChange={(e) =>
                setFilterJdId(e.target.value)
              }
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none"
            >
              <option value="">
                Every role
              </option>

              {jobs.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.job_description?.title ||
                    `Role #${item.id}`}
                </option>
              ))}
            </select>
          </div>

          {filteredScreenings.length === 0 ? (
            <div className="flex min-h-56 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50">
              <p className="text-sm text-slate-400">
                {screenings.length === 0
                  ? "No evaluations have been generated."
                  : "No matches satisfy the selected filters."}
              </p>
            </div>
          ) : (
            <div className="space-y-3">

              {filteredScreenings.map((screening) => {

                const resume = resumes.find(
                  (r) =>
                    r.id === screening.resume_id
                );

                const job = jobs.find(
                  (j) =>
                    j.id === screening.jd_id
                );

                return (
                  <div
                    key={screening.id}
                    className="rounded-xl border border-slate-200 p-4 transition hover:border-cyan-200 hover:bg-slate-50"
                  >
                    <div className="flex items-start justify-between gap-4">

                      <div className="min-w-0">
                        <p className="font-black text-slate-900">
                          {resume?.resume?.name ||
                            `Candidate #${screening.resume_id}`}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          {job?.job_description?.title ||
                            `Role #${screening.jd_id}`}
                        </p>

                        <p className="mt-2 line-clamp-2 text-sm leading-5 text-slate-400">
                          {screening.reason}
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <ScoreBadge
                          score={screening.score}
                        />

                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              viewScreening(
                                screening.id
                              )
                            }
                            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-white"
                          >
                            Inspect
                          </button>

                          <button
                            onClick={() =>
                              deleteScreening(
                                screening.id
                              )
                            }
                            className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-100"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Detail panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <p className="text-xs font-bold uppercase tracking-wider text-cyan-600">
            Match details
          </p>

          <h2 className="mt-1 text-xl font-black text-slate-900">
            Evaluation report
          </h2>

          {!selectedScreening ? (
            <div className="mt-5 flex h-64 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50">
              <p className="text-center text-sm text-slate-400">
                Select an evaluation to inspect the AI result.
              </p>
            </div>
          ) : (
            <div className="mt-5">

              <div className="mb-5 grid grid-cols-2 gap-3">

                <div className="rounded-xl bg-slate-900 p-4 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Candidate
                  </p>

                  <p className="mt-1 font-black">
                    #{selectedScreening.resume_id}
                  </p>
                </div>

                <div className="rounded-xl bg-cyan-50 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-600">
                    Role
                  </p>

                  <p className="mt-1 font-black text-slate-900">
                    #{selectedScreening.jd_id}
                  </p>
                </div>
              </div>

              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                Match score
              </label>

              <input
                type="number"
                min="1"
                max="10"
                value={editScore}
                onChange={(e) =>
                  setEditScore(e.target.value)
                }
                className="mb-5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none focus:border-cyan-400"
              />

              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                Evaluation notes
              </label>

              <textarea
                value={editReason}
                onChange={(e) =>
                  setEditReason(e.target.value)
                }
                rows={9}
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 outline-none focus:border-cyan-400"
              />

              <button
                onClick={updateScreening}
                className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-black text-white hover:bg-slate-800"
              >
                Save Evaluation
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Screenings;