import { useEffect, useMemo, useState } from "react";

import Navbar from "../components/Navbar";
import HabitCard from "../components/HabitCard";

import "../styles/Tracker.css";

import habits from "../data/habits";
import { loadProgress, saveProgress } from "../utils/storage";

function Tracker({ darkMode, toggleDarkMode }) {
  const [completed, setCompleted] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    setCompleted(loadProgress());
  }, []);

  useEffect(() => {
    saveProgress(completed);
  }, [completed]);

  function toggleHabit(id) {
    if (completed.includes(id)) {
      setCompleted(completed.filter((item) => item !== id));
    } else {
      setCompleted([...completed, id]);
    }
  }

  const ecoScore = useMemo(() => {
    return habits
      .filter((habit) => completed.includes(habit.id))
      .reduce((sum, habit) => sum + habit.points, 0);
  }, [completed]);

  const categories = [
    "All",
    ...new Set(
      habits
        .map((habit) => habit.category)
        .filter(Boolean)
    ),
  ];

  const filteredHabits = habits.filter((habit) => {
    const matchesSearch = habit.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      habit.category === category;

    return matchesSearch && matchesCategory;
  });

  const completionPercentage = Math.round(
    (completed.length / habits.length) * 100
  );

  function resetProgress() {
    const confirmReset = window.confirm(
      "Are you sure you want to reset all progress?"
    );

    if (confirmReset) {
      setCompleted([]);
    }
  }

  return (
    <>
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <div className="tracker-container">

        <div className="tracker-header">
          <div>
            <h1>🌱 Habit Tracker</h1>

            <p>
              Build sustainable habits and earn Eco Points every day.
            </p>
          </div>

          <button
            className="reset-btn"
            onClick={resetProgress}
          >
            Reset Progress
          </button>
        </div>

        <h2>Eco Score: {ecoScore}</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${completionPercentage}%`,
            }}
          />
        </div>

        <p>
          {completed.length} of {habits.length} habits completed (
          {completionPercentage}%)
        </p>

        <div className="tracker-controls">

          <input
            type="text"
            placeholder="Search habits..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat}>
                {cat}
              </option>
            ))}
          </select>

        </div>

        <div className="habits-grid">

          {filteredHabits.length === 0 ? (
            <div className="empty-state">
              <h2>😕 No habits found</h2>

              <p>
                Try another search or choose a different category.
              </p>
            </div>
          ) : (
            filteredHabits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                completed={completed.includes(habit.id)}
                onToggle={toggleHabit}
              />
            ))
          )}

        </div>

      </div>
    </>
  );
}

export default Tracker;