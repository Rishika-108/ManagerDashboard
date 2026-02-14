const AvgFocusCard = ({ value }) => {
  const roundedValue = Number(value).toFixed(1);

  const getLabel = () => {
    if (roundedValue >= 70) return "Strong Focus";
    if (roundedValue >= 40) return "Moderate Focus";
    return "Low Focus";
  };

  const getHint = () => {
    if (roundedValue >= 70)
      return "The team sustained long, focused work sessions.";
    if (roundedValue >= 40)
      return "Focus was mixed with frequent interruptions.";
    return "Focused work time was limited.";
  };

  return (
    <div className="bg-white rounded-lg border p-5 flex flex-col gap-3">
      
      {/* Title */}
      <h3 className="text-sm font-medium text-gray-700">
        Average Focus Time
      </h3>

      {/* Percentage */}
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-semibold text-gray-900">
          {roundedValue}
        </span>
        <span className="text-sm text-gray-500">%</span>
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
        Calculated from aggregated active vs background usage
      </p>
    </div>
  );
};

export default AvgFocusCard;
