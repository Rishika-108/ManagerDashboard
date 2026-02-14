// const TeamHeader = ({ teamName, teamSize, selectedDate, onDateChange }) => {
//   return (
//     <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        
//         {/* Team Info */}
//         <div className="flex flex-col">
//           <h1 className="text-2xl font-bold text-gray-900">Team: {teamName}</h1>
//           <h2 className="text-gray-500 text-sm mt-1 font-medium">
//             {teamSize} team member{teamSize !== 1 ? "s" : ""}
//           </h2>
//         </div>

//         {/* Date Selector */}
//         <div className="flex items-center gap-3 mt-4 sm:mt-0">
//           <label htmlFor="date" className="text-sm font-medium text-gray-600">
//             Select Date
//           </label>
//           <input
//             id="date"
//             type="date"
//             value={selectedDate}
//             onChange={(e) => onDateChange(e.target.value)}
//             className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 
//                        focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//           />
//         </div>

//       </div>
//     </div>
//   );
// };

// export default TeamHeader;
const TeamHeader = ({ teamName, teamSize, selectedDate, onDateChange }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        
        {/* Team Info */}
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold text-gray-900">Team: {teamName}</h1>
          <h2 className="text-gray-500 text-sm mt-1 font-medium">
            {teamSize} team member{teamSize !== 1 ? "s" : ""}
          </h2>
        </div>

        {/* Date Selector */}
        <div className="flex items-center gap-3 mt-4 sm:mt-0">
          <label htmlFor="date" className="text-sm font-medium text-gray-600">
            Select Date
          </label>
          <input
            id="date"
            type="date"
            value={selectedDate}
            onChange={(e) => onDateChange(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 
                       focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

      </div>
    </div>
  );
};

export default TeamHeader;

