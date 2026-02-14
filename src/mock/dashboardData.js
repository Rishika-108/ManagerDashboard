const mockDashboardData = {
  team: {
    name: "Testing",
    size: 3
  },
  metrics: {
    fragmentationScore: 29.0,
    avgFocus: 36.7,
    teamMode: "Fragmented Work"
  },
  trends: {
    fragmentation: [
      { date: "2026-02-10", value: 28.4 },
      { date: "2026-02-11", value: 34.8 },
      { date: "2026-02-12", value: 42.0 },
      { date: "2026-02-13", value: 29.0 }
    ],
    focus: [
      { date: "2026-02-10", value: 72.3 },
      { date: "2026-02-11", value: 68.75 },
      { date: "2026-02-12", value: 0.04 },
      { date: "2026-02-13", value: 0.14 }
    ]
  },
  participation: {
    active: 2,
    total: 3
  },
  wellness: {
    burnoutRisk: "Medium"
  },
  insights: [
    "Team fragmentation increased over the last 3 days",
    "Focus dropped sharply on Feb 12",
    "Inconsistent work patterns detected across the team"
  ]
};

export default mockDashboardData;
