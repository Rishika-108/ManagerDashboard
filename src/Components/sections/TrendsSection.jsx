import FragmentationTrendChart from "../charts/FragmentationTrendChart";
import FocusVsFragmentationChart from "../charts/FocusVsFragmentaionChart";


const TrendsSection = ({
  fragmentationTrend,
  focusTrend,
}) => {
  const hasTrendData =
    fragmentationTrend?.length > 1 || focusTrend?.length > 1;

  return (
    <section>
      
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Work Pattern Trends
        </h2>
        <p className="text-sm text-gray-500">
          How team focus and fragmentation have changed over time
        </p>
      </div>

      {/* Content */}
      {!hasTrendData ? (
        <div className="bg-white border rounded-lg p-5 text-sm text-gray-500">
          Not enough historical data to display trends yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Fragmentation over time */}
          <div className="bg-white border rounded-lg p-5">
            <h3 className="text-sm font-medium text-gray-700 mb-3">
              Fragmentation Trend
            </h3>
            <FragmentationTrendChart data={fragmentationTrend} />
          </div>

          {/* Focus vs Fragmentation */}
          <div className="bg-white border rounded-lg p-5">
            <h3 className="text-sm font-medium text-gray-700 mb-3">
              Focus vs Fragmentation
            </h3>
            <FocusVsFragmentationChart
              fragmentationData={fragmentationTrend}
              focusData={focusTrend}
            />
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <p className="mt-3 text-xs text-gray-400">
        Trends are based on aggregated daily signals and are intended for
        pattern awareness, not performance evaluation.
      </p>
    </section>
  );
};

export default TrendsSection;
