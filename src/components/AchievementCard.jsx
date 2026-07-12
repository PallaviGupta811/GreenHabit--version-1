function AchievementCard({ title, unlocked }) {
  return (
    <div
      style={{
        background: unlocked ? "#4CAF50" : "#ddd",
        color: unlocked ? "white" : "#555",
        padding: "20px",
        borderRadius: "15px",
        width: "220px",
        textAlign: "center",
      }}
    >
      <h2>{unlocked ? "🏆" : "🔒"}</h2>

      <h3>{title}</h3>
    </div>
  );
}

export default AchievementCard;