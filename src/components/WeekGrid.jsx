import { Check, Minus, X } from "lucide-react";
import { getLocalDateKey, getHabitDayStatus } from "../utils/streakCalculator";
import { getHabitColorClass } from "../utils/habitColor";

const weekdayShortNames = {
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
  Sunday: "Sun",
};

const statusLabels = {
  completed: "Completed",
  missed: "Not completed",
  "not-scheduled": "Not scheduled",
};

function getScheduleLabel(habit) {
  if (habit.frequency === "Daily") return "Everyday";

  return (habit.selectedDays || [])
    .map((day) => weekdayShortNames[day] || day.slice(0, 3))
    .join(", ");
}

/**
 * Returns the last 7 days ending today, oldest first.
 * Each entry has { key, label } where label is the short weekday name.
 */
function getLast7Days() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = getLocalDateKey(d);
    const weekday = d.toLocaleDateString("en-US", { weekday: "long" });

    return { key, label: weekdayShortNames[weekday] ?? weekday.slice(0, 3) };
  });
}

function WeekGrid({ habits = [] }) {
  const days = getLast7Days();

  return (
    <section className="week-card">
      <header className="week-tracker-heading">
        <div>
          <h3>Track</h3>
          <p>weekly habits</p>
        </div>
        <span className="week-tracker-period">Last 7 days</span>
      </header>

      {habits.length === 0 ? (
        <p className="week-tracker-empty">
          Add a habit to see your weekly progress here.
        </p>
      ) : (
        <>
          <div className="week-tracker-list">
            {habits.map((habit) => (
              <article
                className={`week-tracker-habit habit-tone ${getHabitColorClass(habit.id)}`}
                key={habit.id}
              >
                <div className="week-tracker-habit-heading">
                  <div className="week-tracker-habit-name">
                    <span className="week-tracker-emoji" aria-hidden="true">
                      {habit.icon}
                    </span>
                    <strong>{habit.name}</strong>
                  </div>
                  <span className="week-tracker-schedule">
                    {getScheduleLabel(habit)}
                  </span>
                </div>

                <div
                  className="week-tracker-days"
                  aria-label={`Last seven days for ${habit.name}`}
                >
                  {days.map((day) => {
                    const status = getHabitDayStatus(habit, day.key);
                    const cssStatus = status === "not-scheduled"
                      ? "unscheduled"
                      : status;
                    const StatusIcon = status === "completed"
                      ? Check
                      : status === "missed"
                        ? X
                        : Minus;

                    return (
                      <div className="week-tracker-day" key={day.key}>
                        <span className="week-tracker-day-label">{day.label}</span>
                        <span
                          className={`week-tracker-dot is-${cssStatus}`}
                          title={statusLabels[status]}
                          aria-label={`${day.label}: ${statusLabels[status]}`}
                        >
                          <StatusIcon size={10} strokeWidth={3} aria-hidden="true" />
                        </span>
                      </div>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>

          <div className="week-tracker-legend" aria-label="History status legend">
            <span className="week-tracker-legend-item completed">
              <Check size={13} strokeWidth={3} aria-hidden="true" /> Completed
            </span>
            <span className="week-tracker-legend-item missed">
              <X size={13} strokeWidth={3} aria-hidden="true" /> Not completed
            </span>
            <span className="week-tracker-legend-item unscheduled">
              <Minus size={13} strokeWidth={3} aria-hidden="true" /> Not scheduled
            </span>
          </div>
        </>
      )}
    </section>
  );
}

export default WeekGrid;
