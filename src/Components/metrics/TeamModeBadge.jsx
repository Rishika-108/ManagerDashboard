const TeamModeBadge = ({ mode }) => {
  const MODE_CONFIG = {
    fragmented: {
      label: "Fragmented Work",
      description: "Work sessions were frequently interrupted.",
    },
    focused: {
      label: "Hyper-focus",
      description: "Long, uninterrupted work sessions detected.",
    },
    stagnant: {
      label: "Stagnation",
      description: "Low activity or extended idle periods observed.",
    },
  };

  const currentMode = MODE_CONFIG[mode] || {
    label: "Unknown",
    description: "Insufficient data to classify work mode.",
  };

  return (
    <div className="bg-white rounded-lg border p-5 flex flex-col gap-3">
      
      {/* Title */}
      <h3 className="text-sm font-medium text-gray-700">
        Team Work Mode
      </h3>

      {/* Badge */}
      <span className="inline-flex w-fit items-center rounded-full px-3 py-1 text-sm font-medium bg-gray-100 text-gray-800">
        {currentMode.label}
      </span>

      {/* Description */}
      <p className="text-xs text-gray-500">
        {currentMode.description}
      </p>

      {/* Privacy Note */}
      <p className="text-xs text-gray-400 mt-2">
        Mode inferred from aggregated daily patterns
      </p>
    </div>
  );
};

export default TeamModeBadge;
