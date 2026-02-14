import { useEffect, useState } from "react";
import { supabase } from "./services/supabaseClient";
import { fetchTeamDashboardData } from "./services/dashboardApi";
import mockDashboardData from "./mock/dashboardData";
import { generateTeamInsights } from "./utils/insightEngine";

// Layout Components
import TeamHeader from "./Components/layout/TeamHeader";
import PrivacyFooter from "./Components/layout/PrivacyFooter";

// Dashboard Sections
import CoreMetrics from "./Components/sections/CoreMetrics";
import TrendsSection from "./Components/sections/TrendsSection";
import ParticipationSection from "./Components/sections/ParticipationSection";
import WellnessSection from "./Components/sections/WellnessSection";
import InsightsSection from "./Components/sections/InsightsSection";

// Common
import LoadingState from "./Components/common/LoadingState";
import DashboardHeader from "./Components/layout/DashboardHeader";

function App() {
  const TEAM_ID = "913db225-afbc-4ea5-a2a5-c93a64ff883c";
  const [selectedDate, setSelectedDate] = useState("2026-02-13");
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const USE_MOCK_DATA = false;

  // Async fetch wrapper
  async function fetchAndSetDashboard() {
    setLoading(true);
    try {
      const data = USE_MOCK_DATA
        ? mockDashboardData
        : await fetchTeamDashboardData(TEAM_ID, selectedDate);
      setDashboardData(data);
    } catch (err) {
      console.error("Dashboard load failed", err);
    } finally {
      setLoading(false);
    }
  }

  // ✅ Effect for fetching dashboard data
  useEffect(() => {
    async function loadDashboard() {
      await fetchAndSetDashboard();
    }

    loadDashboard();
  }, [selectedDate]);

  // ✅ Effect for Supabase realtime updates
  useEffect(() => {
    if (USE_MOCK_DATA) return;

    const channel = supabase
      .channel("team-dashboard-realtime")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "daily_team_aggregates",
          filter: `team_id=eq.${TEAM_ID}`,
        },
        () => {
          fetchAndSetDashboard(); // safe async call
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedDate]);

  if (loading || !dashboardData) return <LoadingState />;

  const participationRate =
    dashboardData.participation.total > 0
      ? (dashboardData.participation.active /
          dashboardData.participation.total) *
        100
      : 0;

  const insights = generateTeamInsights({
    fragmentationScore: dashboardData.metrics.fragmentationScore,
    avgFocus: dashboardData.metrics.avgFocus,
    teamMode: dashboardData.metrics.teamMode,
    participationRate,
  });

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col font-sans">
      <DashboardHeader/>


      {/* 🔹 Main Content */}
      <main className="flex-1 px-6 py-8 max-w-7xl mx-auto w-full space-y-8">

         {/* Top Section: Core Metrics */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
        <TeamHeader
        teamName={dashboardData.team.name}
        teamSize={dashboardData.team.size}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
      />
        </div>

        {/* Top Section: Core Metrics */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
          <CoreMetrics
            fragmentationScore={dashboardData.metrics.fragmentationScore}
            avgFocus={dashboardData.metrics.avgFocus}
            teamMode={dashboardData.metrics.teamMode}
          />
        </div>

        {/* Middle Section: Trends */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
          <TrendsSection
            fragmentationTrend={dashboardData.trends.fragmentation}
            focusTrend={dashboardData.trends.focus}
          />
        </div>

        {/* Participation & Wellness Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <ParticipationSection
              activeUsers={dashboardData.participation.active}
              totalUsers={dashboardData.participation.total}
              participationRate={participationRate} // optional circular progress
            />
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <WellnessSection
              burnoutRisk={dashboardData.wellness.burnoutRisk}
            />
          </div>
        </div>

        {/* Bottom Section: Insights */}
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
          <InsightsSection insights={insights} />
        </div>
      </main>

      {/* 🔹 Footer */}
      <PrivacyFooter />
    </div>
  );
}

export default App;
