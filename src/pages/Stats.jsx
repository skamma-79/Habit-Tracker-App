import { useContext, useState } from "react";
import { HabitContext } from "../context/HabitContextValue";
import EmptyState from "../components/EmptyState";
import { calculateStreaks, getLocalDateKey } from "../utils/streakCalculator";
import { getHabitColorClass } from "../utils/habitColor";

function Stats() {
  const { habits } = useContext(HabitContext);
  const [period, setPeriod] = useState(7);

  function getHabitStats(habit) {
    const today = new Date();
    const completionDates = habit.completionDates || [];
    let scheduledDays = 0;
    let completedDays = 0;

    for (let i = 0; i < period; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateKey = getLocalDateKey(date);
      const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
      const isScheduled =
        habit.frequency === "Daily" || habit.selectedDays?.includes(weekday);

      if (isScheduled) {
        scheduledDays++;
        if (completionDates.includes(dateKey)) completedDays++;
      }
    }

    const percentage = scheduledDays
      ? Math.round((completedDays / scheduledDays) * 100)
      : 0;
    const { currentStreak, bestStreak } = calculateStreaks(
      completionDates,
      habit.frequency,
      habit.selectedDays
    );

    return { percentage, completedDays, scheduledDays, currentStreak, bestStreak };
  }

  const activeHabits = habits.filter((habit) => !habit.archived);

  return (
    <section>
      <h1>Statistics</h1>
      <p className="muted">Track your consistency and progress.</p>

      <div className="stats-period">
        <button className={period === 7 ? "selected" : ""} onClick={() => setPeriod(7)}>
          Last 7 Days
        </button>
        <button className={period === 30 ? "selected" : ""} onClick={() => setPeriod(30)}>
          Last 30 Days
        </button>
      </div>

      {activeHabits.length === 0 ? (
        <EmptyState
          title="No statistics yet"
          message="Create a habit and start checking it off. Your progress will appear here."
        />
      ) : (
        <div className="stats-habits">
          {activeHabits.map((habit) => {
            const stats = getHabitStats(habit);

            return (
              <div className={`stats-habit-card habit-tone ${getHabitColorClass(habit.id)}`} key={habit.id}>
                <div className="stats-habit-heading">
                  <div>
                    <span>{habit.icon}</span>
                    <strong>{habit.name}</strong>
                  </div>
                  <strong>{stats.percentage}%</strong>
                </div>

                <div className="stats-progress-track">
                  <div
                    className="stats-progress-fill"
                    style={{ width: `${stats.percentage}%` }}
                  />
                </div>

                <p className="muted">
                  {stats.completedDays} / {stats.scheduledDays} days completed
                </p>

                <div className="stats-streaks">
                  <span>🔥 Current: {stats.currentStreak} days</span>
                  <span>🏆 Best: {stats.bestStreak} days</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Stats;
