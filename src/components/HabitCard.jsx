
import { Check, Flame } from "lucide-react";
import {
  calculateStreaks,
  getLocalDateKey,
} from "../utils/streakCalculator";

function HabitCard({ habit, onToggle }) {
  const completionDates = habit.completionDates || [];
  const today = getLocalDateKey();

  const isCompleted = completionDates.includes(today);

  const { currentStreak } = calculateStreaks(
    completionDates,
    habit.frequency,
    habit.selectedDays
  );

  return (
    <div className="habit-card">
      <div className="habit-info">
        <span className="habit-icon">{habit.icon}</span>

        <div>
          <h3>{habit.name}</h3>
          <p>{habit.frequency}</p>

          <div className="streak-info">
            <Flame size={14} />
            <span>{currentStreak} day streak</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`check-btn ${isCompleted ? "completed" : ""}`}
        onClick={() => onToggle(habit.id)}
        aria-label={`Mark ${habit.name} as ${
          isCompleted ? "incomplete" : "complete"
        }`}
      >
        {isCompleted && <Check size={18} />}
      </button>
    </div>
  );
}

export default HabitCard;
