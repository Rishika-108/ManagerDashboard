const FocusVsFragmentationChart = ({ fragmentationData, focusData }) => {
  if (
    !fragmentationData ||
    !focusData ||
    fragmentationData.length === 0 ||
    focusData.length === 0
  ) {
    return (
      <p className="text-xs text-gray-500">
        Not enough data to compare focus and fragmentation.
      </p>
    );
  }

  // Align data by date
  const merged = fragmentationData
    .map((f) => {
      const focusMatch = focusData.find((fd) => fd.date === f.date);
      return focusMatch
        ? { date: f.date, fragmentation: f.value, focus: focusMatch.value }
        : null;
    })
    .filter(Boolean);

  if (merged.length === 0) {
    return (
      <p className="text-xs text-gray-500">
        No overlapping dates between focus and fragmentation data.
      </p>
    );
  }

  const width = 320;
  const height = 140;
  const padding = 20;

  const scaleX = (index) =>
    padding + (index / (merged.length - 1 || 1)) * (width - padding * 2);

  const scaleY = (value) =>
    height - padding - (value / 100) * (height - padding * 2);

  // Create smooth line paths
  const createPath = (dataKey) =>
    merged
      .map((d, i) => `${i === 0 ? "M" : "L"}${scaleX(i)},${scaleY(d[dataKey])}`)
      .join(" ");

  return (
    <div className="w-full overflow-x-auto">
      <svg width={width} height={height}>
        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map((t, i) => (
          <line
            key={i}
            x1={padding}
            y1={padding + t * (height - padding * 2)}
            x2={width - padding}
            y2={padding + t * (height - padding * 2)}
            stroke="#E5E7EB"
            strokeDasharray="2 2"
          />
        ))}

        {/* Baseline */}
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="#E5E7EB"
        />

        {/* Fragmentation Line */}
        <path
          d={createPath("fragmentation")}
          fill="none"
          stroke="url(#fragGradient)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Focus Line */}
        <path
          d={createPath("focus")}
          fill="none"
          stroke="url(#focusGradient)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Gradients */}
        <defs>
          <linearGradient id="fragGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EF4444" /> {/* Red */}
            <stop offset="100%" stopColor="#FCA5A5" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="focusGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B82F6" /> {/* Blue */}
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Data points */}
        {merged.map((d, i) => (
          <g key={i}>
            <circle
              cx={scaleX(i)}
              cy={scaleY(d.fragmentation)}
              r="4"
              fill="#EF4444"
              stroke="#fff"
              strokeWidth="1"
            />
            <circle
              cx={scaleX(i)}
              cy={scaleY(d.focus)}
              r="4"
              fill="#3B82F6"
              stroke="#fff"
              strokeWidth="1"
            />
          </g>
        ))}
      </svg>

      {/* Legend */}
      <div className="flex gap-4 mt-2 text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <span className="inline-block w-3 h-1 rounded-full bg-red-500" />
          Fragmentation
        </div>
        <div className="flex items-center gap-1">
          <span className="inline-block w-3 h-1 rounded-full bg-blue-500" />
          Focus
        </div>
      </div>
    </div>
  );
};

export default FocusVsFragmentationChart;

