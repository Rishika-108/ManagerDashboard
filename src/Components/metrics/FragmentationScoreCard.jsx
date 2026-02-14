const FragmentationScoreCard = ({ value }) => {
  // Simple interpretation bands
  const getLabel = () => {
    if (value <= 25) return "Low Fragmentation";
    if (value <= 50) return "Moderate Fragmentation";
    return "High Fragmentation";
  };

  const getHint = () => {
    if (value <= 25)
      return "Work sessions are mostly uninterrupted.";
    if (value <= 50)
      return "Some context switching detected.";
    return "Frequent context switching across tools.";
  };

  return (
    <div className="bg-white rounded-lg border p-5 flex flex-col gap-3">
      
      {/* Title */}
      <h3 className="text-sm font-medium text-gray-700">
        Team Fragmentation Score
      </h3>

      {/* Score */}
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-semibold text-gray-900">
          {value}
        </span>
        <span className="text-sm text-gray-500">/ 100</span>
      </div>

      {/* Label */}
      <p className="text-sm font-medium text-gray-800">
        {getLabel()}
      </p>

      {/* Hint */}
      <p className="text-xs text-gray-500">
        {getHint()}
      </p>

      {/* Privacy Note */}
      <p className="text-xs text-gray-400 mt-2">
        Based on aggregated app-switching signals
      </p>
    </div>
  );
};

export default FragmentationScoreCard;
