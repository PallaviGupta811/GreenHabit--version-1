import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import ProgressChart from "../components/ProgressChart";
import AchievementCard from "../components/AchievementCard";

import habits from "../data/habits";
import tips from "../data/tips";

import { loadProgress, updateStreak } from "../utils/storage";

function Dashboard({ darkMode, toggleDarkMode }) {
  const completed = loadProgress();

  const streak = updateStreak();

  const randomTip = tips[Math.floor(Math.random() * tips.length)];

  const completedHabits = habits.filter((habit) =>
    completed.includes(habit.id)
  );

  const ecoScore = completedHabits.reduce(
    (sum, habit) => sum + habit.points,
    0
  );

  const completion = Math.round(
    (completed.length / habits.length) * 100
  );

  const waterSaved = completedHabits.reduce(
    (sum, habit) => sum + habit.impact.water,
    0
  );

  const co2Reduced = completedHabits.reduce(
    (sum, habit) => sum + habit.impact.co2,
    0
  );

  const plasticSaved = completedHabits.reduce(
    (sum, habit) => sum + habit.impact.plastic,
    0
  );

  let ecoLevel = "🌱 Eco Beginner";

  if (ecoScore >= 80) ecoLevel = "🌿 Nature Protector";
  if (ecoScore >= 180) ecoLevel = "🌳 Green Guardian";
  if (ecoScore >= 260) ecoLevel = "🌍 Climate Champion";

  return (
    <>
      <Navbar
       darkMode={darkMode}
       toggleDarkMode={toggleDarkMode}
        />

      <div
        style={{
          maxWidth: "1200px",
          margin: "40px auto",
          padding: "20px",
        }}
      >
        <h1>Dashboard</h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <DashboardCard
            title="Eco Score"
            value={ecoScore}
            color="#2E7D32"
            icon="🌱"
          />

          <DashboardCard
            title="Completed"
            value={completed.length}
            color="#43A047"
            icon="✅"
          />

          <DashboardCard
            title="Completion"
            value={`${completion}%`}
            color="#66BB6A"
            icon="📈"
          />

          <DashboardCard
            title="Eco Level"
            value={ecoLevel}
            color="#1B5E20"
            icon="🏆"
          />
        </div>

        <h2 style={{ marginTop: "60px" }}>
          🌍 Environmental Impact
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          <DashboardCard
            title="Water Saved"
            value={`${waterSaved} L`}
            color="#0288D1"
            icon="💧"
          />

          <DashboardCard
            title="CO₂ Reduced"
            value={`${co2Reduced} kg`}
            color="#388E3C"
            icon="🌍"
          />

          <DashboardCard
            title="Plastic Avoided"
            value={plasticSaved}
            color="#FB8C00"
            icon="♻️"
          />
        </div>

        <div style={{ marginTop: "50px" }}>
          <ProgressChart completed={completed.length} />
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: "50px",
          }}
        >
          <h2>🔥 Daily Streak</h2>

          <h1
            style={{
              color: "#2E7D32",
              fontSize: "3rem",
            }}
          >
            {streak} Day{streak !== 1 ? "s" : ""}
          </h1>
        </div>

        <div style={{ marginTop: "60px" }}>
          <h2 style={{ textAlign: "center" }}>
            🏆 Achievements
          </h2>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
              marginTop: "25px",
            }}
          >
            <AchievementCard
              title="Eco Beginner"
              unlocked={completed.length >= 1}
            />

            <AchievementCard
              title="Nature Protector"
              unlocked={completed.length >= 5}
            />

            <AchievementCard
              title="Climate Champion"
              unlocked={completed.length >= 12}
            />
          </div>
        </div>

        <div
          style={{
            marginTop: "60px",
            background: "white",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0 8px 20px rgba(0,0,0,.08)",
          }}
        >
          <h2>💡 Eco Tip of the Day</h2>

          <p
            style={{
              marginTop: "15px",
              lineHeight: "1.7",
              color: "#555",
            }}
          >
            {randomTip}
          </p>
        </div>
      </div>
    </>
  );
}

export default Dashboard;