
import { Check } from "lucide-react";

function HabitCard({ habit, onToggle }) {
  return (
    <div className="habit-card">
      <div className="habit-info">
        <span className="habit-icon">{habit.icon}</span>

        <div>
          <h3>{habit.name}</h3>
          <p>{habit.frequency}</p>
        </div>
      </div>

      <button
        type="button"
        className={`check-btn ${habit.completed ? "completed" : ""}`}
        onClick={() => onToggle(habit.id)}
        aria-label={`Mark ${habit.name} as ${habit.completed ? "incomplete" : "complete"}`}
      >
        {habit.completed && <Check size={18} />}
      </button>
    </div>
  );
}

export default HabitCard;
