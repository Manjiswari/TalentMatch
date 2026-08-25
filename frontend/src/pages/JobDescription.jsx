import { useEffect, useState } from "react";
import { JobDescriptionEditor } from "../components/StructuredEditors";

const API_BASE =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

const API_URL = `${API_BASE}/api/job-descriptions`;

function JobDescription() {
  const [jobs, setJobs] = useState([]);
  const [text, setText] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load roles");
      }

      setJobs(data.jobs || []);
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    }
  };

  const createJob = async () => {
    if (!text.trim()) {
      setMessage("Paste a role description before analyzing it");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Role analysis failed"
        );
      }

      setMessage("Role successfully structured by AI");
      setText("");
      setSelectedJob(data.job);

      await fetchJobs();
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const viewJob = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to open role"
        );
      }

      setSelectedJob(data.job);
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    }
  };

  const updateJob = async () => {
    if (!selectedJob) return;

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        `${API_URL}/${selectedJob.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            job: selectedJob.job_description,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Could not update role"
        );
      }

      setSelectedJob(data.job);
      setMessage("Role configuration saved");

      await fetchJobs();
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteJob = async (id) => {
    if (!window.confirm("Remove this role?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to remove role"
        );
      }

      if (selectedJob?.id === id) {
        setSelectedJob(null);
      }

      setMessage("Role removed");
      await fetchJobs();
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    }
  };

  return (
    <div>

      <div className="mb-8">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-600">
          Hiring Configuration
        </p>

        <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Open Roles
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
          Feed a raw job description into the AI engine and turn it into
          structured requirements for candidate matching.
        </p>
      </div>

      {/* Analyzer */}
      <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="bg-slate-900 px-6 py-6 text-white sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
            AI Role Parser
          </p>

          <h2 className="mt-2 text-2xl font-black">
            Define a hiring target
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Paste the complete role description below.
          </p>
        </div>

        <div className="p-6 sm:p-8">

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={11}
            placeholder="Example: We are looking for a Java Full Stack Developer..."
            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100"
          />

          <div className="mt-4 flex flex-wrap items-center gap-3">

            <button
              onClick={createJob}
              disabled={loading}
              className="rounded-xl bg-cyan-400 px-6 py-3 text-sm font-black text-slate-950 transition hover:bg-cyan-300 disabled:opacity-50"
            >
              {loading ? "Analyzing role..." : "Extract Requirements"}
            </button>

            <span className="text-xs text-slate-400">
              AI will identify skills, qualifications and responsibilities.
            </span>
          </div>

          {message && (
            <p className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
              {message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">

        {/* Roles */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Roles
              </p>

              <h2 className="mt-1 text-xl font-black text-slate-900">
                Hiring targets
              </h2>
            </div>

            <button
              onClick={fetchJobs}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-500 hover:bg-slate-50"
            >
              Reload
            </button>
          </div>

          {jobs.length === 0 ? (
            <div className="flex min-h-48 items-center justify-center rounded-xl border border-dashed border-slate-200">
              <p className="text-sm text-slate-400">
                No roles configured yet.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {jobs.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 p-4 transition hover:border-cyan-200 hover:bg-slate-50"
                >
                  <div className="flex items-start justify-between gap-4">

                    <div>
                      <p className="font-black text-slate-900">
                        {item.job_description?.title ||
                          `Role #${item.id}`}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        {item.job_description?.company ||
                          "Company unspecified"}
                      </p>

                      <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                        Role ID {item.id}
                      </p>
                    </div>

                    <div className="flex shrink-0 gap-2">
                      <button
                        onClick={() => viewJob(item.id)}
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-white"
                      >
                        Inspect
                      </button>

                      <button
                        onClick={() => deleteJob(item.id)}
                        className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-100"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Editor */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <p className="text-xs font-bold uppercase tracking-wider text-cyan-600">
            Structured requirements
          </p>

          <h2 className="mt-1 text-xl font-black text-slate-900">
            Role configuration
          </h2>

          {!selectedJob ? (
            <div className="mt-5 flex h-64 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50">
              <p className="text-sm text-slate-400">
                Select a role to inspect its requirements.
              </p>
            </div>
          ) : (
            <div className="mt-5">
              <div className="mb-5 rounded-xl bg-slate-900 p-4 text-white">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Role identifier
                </p>

                <p className="mt-1 font-black">
                  #{selectedJob.id}
                </p>
              </div>

              <JobDescriptionEditor
                job={selectedJob.job_description}
                onChange={(job) =>
                  setSelectedJob({
                    ...selectedJob,
                    job_description: job,
                  })
                }
              />

              <button
                onClick={updateJob}
                disabled={loading}
                className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-black text-white hover:bg-slate-800 disabled:opacity-50"
              >
                {loading
                  ? "Saving configuration..."
                  : "Save Role Configuration"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default JobDescription;