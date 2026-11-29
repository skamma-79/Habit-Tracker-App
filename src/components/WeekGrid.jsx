import { Check, X, Minus } from "lucide-react";
import { getLocalDateKey } from "../utils/streakCalculator";

function WeekGrid({ habits = [] }) {
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - index));
    const weekday = date.toLocaleDateString("en-US", { weekday: "long" });

    return {
      key: getLocalDateKey(date),
      label: date.toLocaleDateString("en-US", { weekday: "short" }),
      weekday,
    };
  });

  return (
    <section className="week-card">
      <div className="section-heading">
        <h3>7-Day Habit History</h3>
        <span>Last 7 days</span>
      </div>

      {habits.length === 0 ? (
        <p className="muted">Add a habit to see its weekly history.</p>
      ) : (
        <div className="week-history">
          {habits.map((habit) => (
            <div className="week-history-habit" key={habit.id}>
              <div className="week-history-title">
                <span>{habit.icon}</span>
                <strong>{habit.name}</strong>
              </div>
              <div className="week-grid">
                {days.map((day) => {
                  const scheduled =
                    habit.frequency === "Daily" ||
                    habit.selectedDays?.includes(day.weekday);
                  const completed = (habit.completionDates || []).includes(day.key);

                  return (
                    <div className="day-box" key={day.key}>
                      <span>{day.label}</span>
                      <div
                        className={
                          !scheduled
                            ? "day-not-scheduled"
                            : completed
                              ? "day-done"
                              : "day-missed"
                        }
                        title={
                          !scheduled
                            ? "Not scheduled"
                            : completed
                              ? "Completed"
                              : "Not completed"
                        }
                      >
                        {!scheduled ? (
                          <Minus size={14} />
                        ) : completed ? (
                          <Check size={15} />
                        ) : (
                          <X size={14} />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default WeekGrid;
