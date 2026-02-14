import { supabase } from "./supabaseClient";

export async function fetchTeamDashboardData(teamId, date) {
  // console.group("📊 fetchTeamDashboardData");
  // console.log("TEAM ID:", teamId);
  // console.log("DATE:", date);

  /* ---------------------------
     0️⃣ Team members (users)
  ---------------------------- */
  const { data: users, error: usersError } = await supabase
    .from("users")
    .select("id")
    .eq("team_id", teamId);

  if (usersError) {
    console.error("❌ USERS QUERY ERROR:", usersError);
    throw usersError;
  }

  // console.log("👥 USERS:", users);

  const teamSize = users?.length || 0;
  // console.log("👥 TEAM SIZE:", teamSize);


  /* ---------------------------
     1️⃣ Team info
  ---------------------------- */
  const { data: team, error: teamError } = await supabase
    .from("teams")
    .select("name")
    .eq("team_id", teamId)
    .maybeSingle();

  if (teamError || !team) {
    console.error("❌ TEAM QUERY ERROR:", teamError, team);
    throw new Error("Team not found or access denied");
  }

  // console.log("🏷️ TEAM:", team);

  /* ---------------------------
     2️⃣ Daily aggregates (selected date)
  ---------------------------- */
  const { data: rows = [], error: aggError } = await supabase
    .from("daily_team_aggregates")
    .select("user_id, focus_percentage, fragmentation_score")
    .eq("team_id", teamId)
    // .eq("date", date);
    .gte("date", date + "T00:00:00Z")
    .lte("date", date + "T23:59:59Z");

  if (aggError) {
    console.error("❌ AGGREGATES QUERY ERROR:", aggError);
    throw aggError;
  }

  // console.log("📅 AGGREGATES (RAW):", rows);

  const totalRows = rows.length;
  // console.log("📊 ROW COUNT (DATE):", totalRows);

  const activeRows = rows.filter(
    r =>
      Number(r.focus_percentage) > 0 ||
      Number(r.fragmentation_score) > 0
  );

  // console.log("⚡ ACTIVE ROWS:", activeRows);

  const activeUsers = activeRows.length;
  // console.log("⚡ ACTIVE USERS COUNT:", activeUsers);

  const avgFocus =
    activeRows.reduce(
      (sum, r) => sum + Number(r.focus_percentage),
      0
    ) / (activeUsers || 1);

  const avgFragmentation =
    activeRows.reduce(
      (sum, r) => sum + Number(r.fragmentation_score),
      0
    ) / (activeUsers || 1);

  // console.log("🎯 AVG FOCUS:", avgFocus);
  // console.log("🧩 AVG FRAGMENTATION:", avgFragmentation);

  /* ---------------------------
     3️⃣ Trends (all dates)
  ---------------------------- */
  const { data: trendRows = [], error: trendError } = await supabase
    .from("daily_team_aggregates")
    .select("date, focus_percentage, fragmentation_score")
    .eq("team_id", teamId)
    .order("date", { ascending: true });

  if (trendError) {
    console.error("❌ TRENDS QUERY ERROR:", trendError);
    throw trendError;
  }

  // console.log("📈 TREND ROWS (RAW):", trendRows);

  const trendsByDate = {};

  trendRows.forEach(row => {
    if (!trendsByDate[row.date]) {
      trendsByDate[row.date] = { focus: [], fragmentation: [] };
    }
    trendsByDate[row.date].focus.push(Number(row.focus_percentage));
    trendsByDate[row.date].fragmentation.push(Number(row.fragmentation_score));
  });

  // console.log("📈 TRENDS GROUPED:", trendsByDate);

  const fragmentationTrend = Object.entries(trendsByDate).map(
    ([date, values]) => ({
      date,
      value:
        values.fragmentation.reduce((s, v) => s + v, 0) /
        (values.fragmentation.length || 1),
    })
  );

  const focusTrend = Object.entries(trendsByDate).map(
    ([date, values]) => ({
      date,
      value:
        values.focus.reduce((s, v) => s + v, 0) /
        (values.focus.length || 1),
    })
  );

  // console.log("📉 FRAGMENTATION TREND:", fragmentationTrend);
  // console.log("📈 FOCUS TREND:", focusTrend);

  /* ---------------------------
     4️⃣ Derived signals
  ---------------------------- */
  const teamMode =
    avgFragmentation > 50
      ? "fragmented"
      : avgFocus > 70
      ? "focused"
      : "stagnant";

  const burnoutRisk =
    avgFragmentation > 60
      ? "high"
      : avgFragmentation > 40
      ? "medium"
      : "low";

  // console.log("🧠 TEAM MODE:", teamMode);
  // console.log("🔥 BURNOUT RISK:", burnoutRisk);

  /* ---------------------------
     5️⃣ Final object
  ---------------------------- */
  const finalPayload = {
    team: {
      name: team.name,
      size: teamSize,
    },
    metrics: {
      fragmentationScore: Number(avgFragmentation.toFixed(1)),
      avgFocus: Number(avgFocus.toFixed(1)),
      teamMode,
    },
    trends: {
      fragmentation: fragmentationTrend,
      focus: focusTrend,
    },
    participation: {
      active: activeUsers,
      total: teamSize,
    },
    wellness: {
      burnoutRisk,
    },
  };

  // console.log("✅ FINAL DASHBOARD PAYLOAD:", finalPayload);
  console.groupEnd();

  return finalPayload;
}
