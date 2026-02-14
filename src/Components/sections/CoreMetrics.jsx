import FragmentationScoreCard from "../metrics/FragmentationScoreCard";
import AvgFocusCard from "../metrics/AvgFocusCard";
import TeamModeBadge from "../metrics/TeamModeBadge";

const CoreMetrics = ({
  fragmentationScore,
  avgFocus,
  teamMode,
}) => {
  return (
    <section>
      {/* Section Header */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Team Focus Overview
        </h2>
        <p className="text-sm text-gray-500">
          Aggregated signals reflecting how the team worked on this day
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <FragmentationScoreCard value={fragmentationScore} />
        <AvgFocusCard value={avgFocus} />
        <TeamModeBadge mode={teamMode} />
      </div>
    </section>
  );
};

export default CoreMetrics;
