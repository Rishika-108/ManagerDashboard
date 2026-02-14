const InsightsSection = ({ insights }) => {
  if (!insights || insights.length === 0) {
    return (
      <section className="bg-white border rounded-lg p-5">
        <h2 className="text-sm font-medium text-gray-800">
          Team Insights
        </h2>
        <p className="mt-3 text-xs text-gray-500">
          No notable patterns detected for this day.
        </p>
      </section>
    );
  }

  return (
    <section className="bg-white border rounded-lg p-5">
      
      {/* Header */}
      <h2 className="text-sm font-medium text-gray-800">
        Team Insights & Suggestions
      </h2>

      {/* Insights List */}
      <ul className="mt-3 space-y-3">
        {insights.map((insight, index) => (
          <li
            key={index}
            className="text-sm text-gray-700 flex items-start gap-2"
          >
            <span className="text-gray-400 mt-1">•</span>
            <span>{insight}</span>
          </li>
        ))}
      </ul>

      {/* Disclaimer */}
      <p className="mt-4 text-xs text-gray-400">
        Insights are generated from aggregated, non-identifying signals and are
        intended to support healthy work practices.
      </p>
    </section>
  );
};

export default InsightsSection;
