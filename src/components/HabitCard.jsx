import "../styles/HabitCard.css";

function HabitCard({ habit, completed, onToggle }) {
  return (
    <div className="habit-card">
      <div>
        <h3 className="habit-title">{habit.title}</h3>

        <p className="habit-description">{habit.description}</p>

        <div className="habit-tags">
          <span className="tag category">{habit.category}</span>

          <span className="tag difficulty">{habit.difficulty}</span>
        </div>

        <strong className="points">
          🌱 +{habit.points} Eco Points
        </strong>
      </div>

      <button
        className={`complete-btn ${completed ? "completed" : ""}`}
        onClick={() => onToggle(habit.id)}
      >
        {completed ? "✓ Completed" : "Complete Habit"}
      </button>
    </div>
  );
}

export default HabitCard;