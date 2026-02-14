const DashboardHeader = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition mb-6">
      <div className="max-w-7xl mx-auto flex flex-col">
        {/* App Name */}
        <h1 className="text-3xl font-bold text-gray-900">FocusApp</h1>
        <h2 className="text-gray-500 text-base mt-1 font-medium">
          Manager Dashboard
        </h2>
      </div>
    </div>
  );
};

export default DashboardHeader;
