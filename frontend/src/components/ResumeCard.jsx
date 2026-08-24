function ResumeCard({ resume, onView, onDelete }) {
  const data = resume?.resume || {};

  return (
    <div className="rounded-xl border border-[#e1e4dd] bg-white p-4 transition hover:border-[#c9d3c8]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate font-bold text-[#15222c]">
            {data.name || "Unnamed Candidate"}
          </h3>

          <p className="mt-1 truncate text-sm text-[#718087]">
            {data.email || "No email"}
          </p>

          {data.phone && (
            <p className="mt-1 text-xs text-[#9aa49e]">
              {data.phone}
            </p>
          )}

          <p className="mt-2 text-xs text-[#9aa49e]">
            Resume ID: {resume?.id}
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => onView(resume.id)}
            className="rounded-md border border-[#d9dfd8] px-3 py-1.5 text-xs font-bold text-[#52636a] hover:bg-[#edf3e7]"
          >
            View
          </button>

          <button
            type="button"
            onClick={() => onDelete(resume.id)}
            className="rounded-md bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100"
          >
            Delete
          </button>
        </div>
      </div>

      {Array.isArray(data.skills) && data.skills.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {data.skills.slice(0, 5).map((skill, index) => (
            <span
              key={index}
              className="rounded-full bg-[#edf3e7] px-2.5 py-1 text-[11px] font-semibold text-[#526e3e]"
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default ResumeCard;