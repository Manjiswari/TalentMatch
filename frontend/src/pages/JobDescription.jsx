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

  // GET all job descriptions
  const fetchJobs = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch jobs");
      }

      setJobs(data.jobs || []);
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    }
  };

  // POST - create job description
  const createJob = async () => {
    if (!text.trim()) {
      setMessage("Enter a job description first");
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
        body: JSON.stringify({
          text,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create job description");
      }

      setMessage("Job description created successfully");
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

  // GET one job description
  const viewJob = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch job description");
      }

      setSelectedJob(data.job);
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    }
  };

  // PUT - update job description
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
        throw new Error(data.error || "Failed to update job");
      }

      setSelectedJob(data.job);
      setMessage("Job description updated successfully");

      await fetchJobs();
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // DELETE
  const deleteJob = async (id) => {
    if (!window.confirm("Delete this job description?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete job");
      }

      if (selectedJob?.id === id) {
        setSelectedJob(null);
      }

      setMessage("Job description deleted");

      await fetchJobs();
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    }
  };

  return (
    <div className="mx-auto max-w-[1240px]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold tracking-[-0.06em] text-[#15222c] sm:text-5xl">
          Job descriptions
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#718087]">
          Add job descriptions and let AI convert them into structured
          requirements.
        </p>
      </div>

      {/* Create */}
      <div className="mb-8 border border-[#e1e4dd] bg-[#fbfbf7] p-6 sm:p-8">
        <h2 className="mb-4 text-lg font-semibold">
          Create Job Description
        </h2>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          placeholder="Paste the job description here..."
          className="w-full resize-none rounded-lg border border-[#d9dfd8] bg-white p-4 text-sm outline-none focus:border-[#9fca4e] focus:ring-2 focus:ring-[#c8f36a]/40"
        />

        <button
          onClick={createJob}
          disabled={loading}
          className="mt-4 rounded-lg bg-[#15222c] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#273944] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Processing..." : "Analyze Job Description"}
        </button>

        {message && (
          <p className="mt-4 rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
            {message}
          </p>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Job list */}
        <div className="border border-[#e1e4dd] bg-[#fbfbf7] p-6 sm:p-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              Job Descriptions
            </h2>

            <button
              onClick={fetchJobs}
              className="text-sm text-gray-500 hover:text-black"
            >
              Refresh
            </button>
          </div>

          {jobs.length === 0 ? (
            <p className="text-sm text-gray-500">
              No job descriptions found.
            </p>
          ) : (
            <div className="space-y-3">
              {jobs.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-gray-200 bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-bold text-gray-900">
                        {item.job_description?.title ||
                          `Job Description #${item.id}`}
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        {item.job_description?.company ||
                          "Company not specified"}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        ID: {item.id}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => viewJob(item.id)}
                        className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50"
                      >
                        View
                      </button>

                      <button
                        onClick={() => deleteJob(item.id)}
                        className="rounded-md bg-red-50 px-3 py-1.5 text-sm text-red-600 hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Editor */}
        <div className="border border-[#e1e4dd] bg-[#fbfbf7] p-6 sm:p-8">
          <h2 className="mb-4 text-lg font-semibold">
            Job Details
          </h2>

          {!selectedJob ? (
            <div className="flex h-64 items-center justify-center rounded-lg border border-dashed border-[#cfd8ce] bg-white">
              <p className="text-sm text-gray-400">
                Select a job description to view or edit it.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-4 rounded-lg bg-gray-50 p-3">
                <p className="text-xs text-gray-400">
                  Job Description ID
                </p>

                <p className="font-medium">
                  {selectedJob.id}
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
                className="mt-4 w-full rounded-lg bg-[#15222c] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#273944] disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default JobDescription;