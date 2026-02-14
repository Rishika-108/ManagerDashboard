const LoadingState = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="flex flex-col items-center gap-4">
        
        {/* Spinner */}
        <div className="h-10 w-10 border-4 border-gray-300 border-t-gray-900 rounded-full animate-spin" />

        {/* Message */}
        <p className="text-sm text-gray-600">
          Analyzing team work patterns…
        </p>

        {/* Subtext */}
        <p className="text-xs text-gray-400">
          No individual data is accessed
        </p>
      </div>
    </div>
  );
};

export default LoadingState;
