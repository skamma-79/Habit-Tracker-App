import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, X, Minus, Flame, Trophy } from "lucide-react";

import { HabitContext } from "../context/HabitContextValue";
import EmptyState from "../components/EmptyState";
import { calculateStreaks, getLocalDateKey } from "../utils/streakCalculator";
import { getHabitColorClass } from "../utils/habitColor";

function HabitDetails() {
  const { habitId } = useParams();
  const { habits } = useContext(HabitContext);

  const habit = habits.find((item) => String(item.id) === habitId);

  if (!habit) {
    return (
      <section className="habit-details-page">
        <EmptyState
          title="Habit not found"
          message="This habit may have been deleted or the link may be incorrect."
        />
        <Link className="details-back-link" to="/habits">
          <ArrowLeft size={17} /> Back to My Habits
        </Link>
      </section>
    );
  }

  const completionDates = habit.completionDates || [];
  const { currentStreak, bestStreak } = calculateStreaks(completionDates);
  const today = new Date();

  const history = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - index));

    const dateKey = getLocalDateKey(date);
    const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
    const scheduled =
      habit.frequency === "Daily" || habit.selectedDays?.includes(weekday);
    const completed = completionDates.includes(dateKey);

    return {
      key: dateKey,
      weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      scheduled,
      completed,
    };
  });

  const scheduledDays = history.filter((day) => day.scheduled).length;
  const completedDays = history.filter((day) => day.scheduled && day.completed).length;
  const completionRate = scheduledDays
    ? Math.round((completedDays / scheduledDays) * 100)
    : 0;

  return (
    <section className={`habit-details-page habit-tone ${getHabitColorClass(habit.id)}`}>
      <Link className="details-back-link" to="/habits">
        <ArrowLeft size={17} /> Back to My Habits
      </Link>

      <div className="habit-details-header">
        <div className="habit-details-identity">
          <span className="habit-details-icon" aria-hidden="true">
            {habit.icon || "🎯"}
          </span>
          <div>
            <p className="muted">Habit details</p>
            <h1>{habit.name}</h1>
            <span className={`habit-status ${habit.archived ? "archived" : "active"}`}>
              {habit.archived ? "Archived" : "Active"}
            </span>
          </div>
        </div>
        <p className="habit-details-frequency">
          {habit.frequency === "Specific Days"
            ? habit.selectedDays?.join(", ") || "No weekdays selected"
            : "Every day"}
        </p>
      </div>

      <div className="habit-details-stats">
        <article className="habit-detail-stat">
          <Flame size={20} />
          <span>Current streak</span>
          <strong>{currentStreak} days</strong>
        </article>
        <article className="habit-detail-stat">
          <Trophy size={20} />
          <span>Best streak</span>
          <strong>{bestStreak} days</strong>
        </article>
        <article className="habit-detail-stat">
          <Check size={20} />
          <span>Last 7 days</span>
          <strong>{completionRate}%</strong>
        </article>
      </div>

      <div className="habit-details-history">
        <div className="section-heading">
          <div>
            <h2>7-Day History</h2>
            <p className="muted">Your scheduled and completed days.</p>
          </div>
          <span>{completedDays} / {scheduledDays} completed</span>
        </div>

        <div className="habit-details-days">
          {history.map((day) => (
            <div className="habit-details-day" key={day.key}>
              <span className="details-day-name">{day.weekday}</span>
              <span className="details-day-date">{day.date}</span>
              <span
                className={
                  !day.scheduled
                    ? "details-day-status not-scheduled"
                    : day.completed
                      ? "details-day-status completed"
                      : "details-day-status missed"
                }
                title={
                  !day.scheduled
                    ? "Not scheduled"
                    : day.completed
                      ? "Completed"
                      : "Not completed"
                }
              >
                {!day.scheduled ? (
                  <Minus size={15} />
                ) : day.completed ? (
                  <Check size={15} />
                ) : (
                  <X size={15} />
                )}
              </span>
              <span className="details-day-label">
                {!day.scheduled
                  ? "Not scheduled"
                  : day.completed
                    ? "Completed"
                    : "Not completed"}
              </span>
            </div>
          ))}
        </div>

        <div className="habit-details-legend">
          <span><Check size={14} /> Completed</span>
          <span><X size={14} /> Not completed</span>
          <span><Minus size={14} /> Not scheduled</span>
        </div>
      </div>
    </section>
  );
}

export default HabitDetails;
