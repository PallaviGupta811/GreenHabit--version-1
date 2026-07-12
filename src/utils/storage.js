const PROGRESS_KEY = "greenHabitProgress";
const LAST_DATE_KEY = "greenHabitLastVisit";
const STREAK_KEY = "greenHabitStreak";

export function loadProgress() {
  return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || [];
}

export function saveProgress(progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export function getStreak() {
  return Number(localStorage.getItem(STREAK_KEY)) || 0;
}

export function updateStreak() {
  const today = new Date().toDateString();

  const lastVisit = localStorage.getItem(LAST_DATE_KEY);

  let streak = getStreak();

  if (lastVisit !== today) {
    streak++;
    localStorage.setItem(STREAK_KEY, streak);
    localStorage.setItem(LAST_DATE_KEY, today);
  }

  return streak;
}