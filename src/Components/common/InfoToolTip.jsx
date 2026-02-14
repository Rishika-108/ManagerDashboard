import { useState } from "react";

const InfoTooltip = ({ content }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {/* Info Icon */}
      <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-gray-200 text-gray-600 text-xs cursor-default">
        i
      </span>

      {/* Tooltip */}
      {visible && (
        <div className="absolute z-10 top-6 left-1/2 -translate-x-1/2 w-64 bg-gray-900 text-white text-xs rounded-md p-3 shadow-lg">
          {content}
        </div>
      )}
    </div>
  );
};

export default InfoTooltip;
