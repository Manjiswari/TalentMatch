function ScoreBadge({ score }) {
  const numericScore = Number(score);

  let className = "bg-slate-100 text-slate-600";

  if (numericScore >= 8) {
    className = "bg-emerald-50 text-emerald-700";
  } else if (numericScore >= 5) {
    className = "bg-amber-50 text-amber-700";
  } else {
    className = "bg-rose-50 text-rose-600";
  }

  return (
    <span
      className={`inline-flex rounded-lg px-3 py-1.5 text-sm font-black ${className}`}
    >
      {Number.isFinite(numericScore)
        ? `${numericScore}/10`
        : "N/A"}
    </span>
  );
}

export default ScoreBadge;