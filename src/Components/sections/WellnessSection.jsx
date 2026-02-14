const WellnessSection = ({ burnoutRisk }) => {
  const RISK_CONFIG = {
    low: {
      label: "Low Burnout Risk",
      message:
        "Work patterns appear balanced with healthy focus and recovery.",
    },
    medium: {
      label: "Moderate Burnout Risk",
      message:
        "Sustained fragmentation or long focus periods may need attention.",
    },
    high: {
      label: "Elevated Burnout Risk",
      message:
        "Extended strain patterns detected. Consider encouraging rest or focus boundaries.",
    },
  };

  const currentRisk = RISK_CONFIG[burnoutRisk] || {
    label: "Unknown Risk",
    message: "Insufficient data to assess team wellness.",
  };

  return (
    <section className="bg-white border rounded-lg p-5">
      
      {/* Header */}
      <h2 className="text-sm font-medium text-gray-800">
        Team Wellness Signal
      </h2>

      {/* Risk Badge */}
      <div className="mt-3">
        <span className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-gray-100 text-gray-800">
          {currentRisk.label}
        </span>
      </div>

      {/* Message */}
      <p className="mt-3 text-xs text-gray-600">
        {currentRisk.message}
      </p>

      {/* Guidance */}
      <p className="mt-3 text-xs text-gray-500">
        This signal reflects aggregated work patterns over time and is not a
        measure of individual wellbeing.
      </p>
    </section>
  );
};

export default WellnessSection;
