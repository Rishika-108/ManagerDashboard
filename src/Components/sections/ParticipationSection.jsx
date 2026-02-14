const ParticipationSection = ({
  activeUsers,
  totalUsers,
}) => {
  const percentage =
    totalUsers > 0
      ? Math.round((activeUsers / totalUsers) * 100)
      : 0;

  const getMessage = () => {
    if (percentage >= 80)
      return "Data coverage is strong across the team.";
    if (percentage >= 50)
      return "Partial participation — insights may be directional.";
    return "Limited data — interpret signals with caution.";
  };

  return (
    <section className="bg-white border rounded-lg p-5">
      
      {/* Header */}
      <h2 className="text-sm font-medium text-gray-800">
        Data Participation
      </h2>

      {/* Numbers */}
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-2xl font-semibold text-gray-900">
          {activeUsers}
        </span>
        <span className="text-sm text-gray-500">
          of {totalUsers} team members
        </span>
      </div>

      {/* Coverage Bar */}
      <div className="mt-3 w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gray-800"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Message */}
      <p className="mt-3 text-xs text-gray-500">
        {getMessage()}
      </p>

      {/* Privacy Note */}
      <p className="mt-2 text-xs text-gray-400">
        Participation reflects anonymous signal availability, not attendance
      </p>
    </section>
  );
};

export default ParticipationSection;
