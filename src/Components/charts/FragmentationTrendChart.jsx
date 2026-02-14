const FragmentationTrendChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <p className="text-xs text-gray-500">
        No fragmentation data available.
      </p>
    );
  }

  // Sort by date
  const sortedData = [...data].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const width = 320;
  const height = 120;
  const padding = 20;

  const maxValue = 100;
  const minValue = 0;

  const getX = (index) =>
    padding +
    (index / (sortedData.length - 1 || 1)) * (width - padding * 2);

  const getY = (value) =>
    height - padding - ((value - minValue) / (maxValue - minValue)) * (height - padding * 2);

  // Smooth cubic Bezier points
  const linePath = sortedData
    .map((d, i) => `${i === 0 ? "M" : "L"}${getX(i)},${getY(d.value)}`)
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

        {/* Axis baseline */}
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="#E5E7EB"
        />

        {/* Trend line */}
        <path
          d={linePath}
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Gradient definition */}
        <defs>
          <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Data points */}
        {sortedData.map((d, i) => (
          <circle
            key={i}
            cx={getX(i)}
            cy={getY(d.value)}
            r="4"
            fill="#3B82F6"
            stroke="#fff"
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* X-axis labels */}
      <div className="flex justify-between mt-2 text-xs text-gray-400">
        {sortedData.map((d, i) => (
          <span key={i}>
            {new Date(d.date).toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
            })}
          </span>
        ))}
      </div>
    </div>
  );
};

export default FragmentationTrendChart;

