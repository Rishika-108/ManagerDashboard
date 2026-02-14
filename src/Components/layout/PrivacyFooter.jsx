const PrivacyFooter = () => {
  return (
    <footer className="border-t bg-white px-6 py-4 text-sm text-gray-600">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        
        {/* Privacy Message */}
        <p className="text-center sm:text-left">
          🔒 This dashboard shows <span className="font-medium">only aggregated team signals</span>. 
          Individual activity data is never visible to managers.
        </p>

        {/* Trust Badge / Hint */}
        <p className="text-xs text-gray-400">
          Built with privacy-first workplace wellness principles
        </p>
      </div>
    </footer>
  );
};

export default PrivacyFooter;
