import { useEffect, useState } from "react";
import { ResumeEditor } from "../components/StructuredEditors";

const API_URL =
  (import.meta.env.VITE_BACKEND_URL || "http://localhost:3000") +
  "/api/resumes";

function Resume() {
  const [resumes, setResumes] = useState([]);
  const [files, setFiles] = useState([]);
  const [selectedResume, setSelectedResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchResumes = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setResumes(data.resumes || []);
    } catch (error) {
      console.error(error);
      setMessage("Unable to load candidate profiles");
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleUpload = async () => {
    if (files.length === 0) {
      setMessage("Choose one or more resume files first");
      return;
    }

    const formData = new FormData();

    files.forEach((file) => {
      formData.append("files", file);
    });

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(API_URL, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Resume processing failed");
      }

      setMessage(`${data.resumes.length} candidate profile(s) created`);
      setFiles([]);

      document.getElementById("fileInput").value = "";

      fetchResumes();
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Remove this candidate profile?")) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Could not remove candidate");
      }

      setMessage("Candidate profile removed");

      if (selectedResume?.id === id) {
        setSelectedResume(null);
      }

      fetchResumes();
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    }
  };

  const handleView = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`);
      const data = await response.json();

      setSelectedResume(data.resume);
    } catch (error) {
      console.error(error);
      setMessage("Could not open candidate profile");
    }
  };

  const handleUpdate = async () => {
    if (!selectedResume) return;

    try {
      const response = await fetch(
        `${API_URL}/${selectedResume.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            resume: selectedResume.resume,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Update failed");
      }

      setSelectedResume(data.resume);
      setMessage("Candidate profile updated");

      fetchResumes();
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    }
  };

  return (
    <div>

      {/* Page heading */}
      <div className="mb-8">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-600">
          Talent Database
        </p>

        <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Candidate Pool
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
          Build a searchable collection of candidate profiles from uploaded
          resumes.
        </p>
      </div>

      {/* Upload panel */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-cyan-300">
            ↑
          </div>

          <div>
            <h2 className="font-black text-slate-900">
              Import candidate resumes
            </h2>

            <p className="text-xs text-slate-400">
              PDF and TXT files are supported
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">

          <input
            id="fileInput"
            type="file"
            multiple
            accept=".pdf,.txt"
            onChange={(e) =>
              setFiles(Array.from(e.target.files))
            }
            className="block w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-xs file:font-bold file:text-white"
          />

          <button
            onClick={handleUpload}
            disabled={loading}
            className="rounded-xl bg-cyan-400 px-6 py-3 text-sm font-black text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Analyzing..." : "Process Resumes"}
          </button>
        </div>

        {files.length > 0 && (
          <p className="mt-3 text-sm font-medium text-cyan-700">
            {files.length} file(s) queued for processing
          </p>
        )}

        <p className="mt-3 text-xs text-slate-400">
          Maximum 20 files per upload.
        </p>

        {message && (
          <p className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
            {message}
          </p>
        )}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">

        {/* Candidate list */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Database
              </p>

              <h2 className="mt-1 text-xl font-black text-slate-900">
                Candidate profiles
              </h2>
            </div>

            <button
              onClick={fetchResumes}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-500 hover:bg-slate-50"
            >
              Reload
            </button>
          </div>

          {resumes.length === 0 ? (
            <div className="flex min-h-48 items-center justify-center rounded-xl border border-dashed border-slate-200">
              <p className="text-sm text-slate-400">
                No candidate profiles yet.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {resumes.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 p-4 transition hover:border-cyan-200 hover:bg-slate-50"
                >
                  <div className="flex items-center justify-between gap-4">

                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-black text-cyan-300">
                        {(item.resume?.name || "U")
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate font-bold text-slate-900">
                          {item.resume?.name ||
                            "Unnamed candidate"}
                        </p>

                        <p className="truncate text-sm text-slate-500">
                          {item.resume?.email ||
                            "No email available"}
                        </p>

                        <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                          Profile {item.id}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 gap-2">
                      <button
                        onClick={() => handleView(item.id)}
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-white"
                      >
                        Open
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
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

          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-600">
              Profile editor
            </p>

            <h2 className="mt-1 text-xl font-black text-slate-900">
              Candidate information
            </h2>
          </div>

          {!selectedResume ? (
            <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50">
              <p className="text-sm text-slate-400">
                Open a candidate profile to inspect the extracted data.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-5 rounded-xl bg-slate-900 p-4 text-white">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Profile identifier
                </p>

                <p className="mt-1 font-black">
                  #{selectedResume.id}
                </p>
              </div>

              <ResumeEditor
                resume={selectedResume.resume}
                onChange={(resume) =>
                  setSelectedResume({
                    ...selectedResume,
                    resume,
                  })
                }
              />

              <button
                onClick={handleUpdate}
                className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-black text-white transition hover:bg-slate-800"
              >
                Commit Profile Changes
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Resume;