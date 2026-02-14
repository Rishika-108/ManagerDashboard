export function generateTeamInsights({
  fragmentationScore,
  avgFocus,
  teamMode,
  participationRate,
}) {
  const insights = [];

  // Fragmentation-based insights
  if (fragmentationScore > 50) {
    insights.push(
      "High context switching detected across the team. Consider encouraging dedicated focus blocks or fewer simultaneous tools."
    );
  } else if (fragmentationScore > 30) {
    insights.push(
      "Moderate app switching observed. Small workflow adjustments may improve focus continuity."
    );
  }

  // Focus-based insights
  if (avgFocus < 40) {
    insights.push(
      "Focused work time was limited. Scheduling meeting-free periods could help improve deep work."
    );
  } else if (avgFocus > 70) {
    insights.push(
      "The team sustained strong focus for much of the day. Current work rhythms appear effective."
    );
  }

  // Mode-based insight
  if (teamMode === "fragmented") {
    insights.push(
      "Work patterns suggest frequent interruptions. Consider reviewing notification and meeting practices."
    );
  }

  if (teamMode === "stagnant") {
    insights.push(
      "Low activity or extended idle periods were detected. This may indicate time off, meetings, or low signal availability."
    );
  }

  // Participation-based disclaimer insight
  if (participationRate < 50) {
    insights.push(
      "Data coverage was limited for this day, so insights should be interpreted directionally."
    );
  }

  return insights;
}
