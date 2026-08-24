function ScoreBadge({ score }) {
  const numericScore = Number(score);

  let className =
    "bg-gray-100 text-gray-600";

  if (numericScore >= 8) {
    className =
      "bg-[#e2f5b7] text-[#526e3e]";
  } else if (numericScore >= 5) {
    className =
      "bg-yellow-50 text-yellow-700";
  } else {
    className =
      "bg-red-50 text-red-600";
  }

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-sm font-bold ${className}`}
    >
      {Number.isFinite(numericScore)
        ? `${numericScore}/10`
        : "—"}
    </span>
  );
}

export default ScoreBadge;