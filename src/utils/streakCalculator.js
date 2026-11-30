export function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return year + "-" + month + "-" + day;
}

function parseDateKey(dateKey) {
  if (typeof dateKey !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
    return null;
  }

  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(year, month - 1, day, 12);

  return getLocalDateKey(date) === dateKey ? date : null;
}

export function isHabitScheduledOnDate(habit, date) {
  const parsedDate = typeof date === "string" ? parseDateKey(date) : date;

  if (!(parsedDate instanceof Date) || Number.isNaN(parsedDate.getTime())) {
    return false;
  }

  if (habit?.frequency !== "Specific Days") {
    return true;
  }

  const selectedDays = Array.isArray(habit.selectedDays) ? habit.selectedDays : [];
  const weekday = parsedDate.toLocaleDateString("en-US", { weekday: "long" });

  return selectedDays.includes(weekday);
}

export function getHabitDayStatus(habit, dateKey) {
  const date = parseDateKey(dateKey);

  if (!date || !isHabitScheduledOnDate(habit, date)) {
    return "not-scheduled";
  }

  const completionDates = Array.isArray(habit.completionDates)
    ? habit.completionDates
    : [];

  return completionDates.includes(dateKey) ? "completed" : "missed";
}

function getPreviousScheduledDateKey(dateKey, habit) {
  const date = parseDateKey(dateKey);

  if (!date) return null;

  for (let offset = 1; offset <= 7; offset++) {
    const previousDate = new Date(date);
    previousDate.setDate(date.getDate() - offset);
    const previousDateKey = getLocalDateKey(previousDate);

    if (isHabitScheduledOnDate(habit, previousDate)) {
      return previousDateKey;
    }
  }

  return null;
}

/**
 * Calculates streaks from completed scheduled occurrences.
 * Unscheduled calendar days do not break a streak.
 *
 * When today is scheduled but not completed yet, the current streak
 * remains anchored to the previous scheduled occurrence for the rest
 * of the day. A missed scheduled day resets it from the next day onward.
 */
export function calculateStreaks(
  completionDates = [],
  frequency = "Daily",
  selectedDays = [],
  referenceDate = new Date()
) {
  const habit = { frequency, selectedDays };
  const todayKey = getLocalDateKey(referenceDate);
  const today = parseDateKey(todayKey);
  const completedSet = new Set(
    (Array.isArray(completionDates) ? completionDates : []).filter((dateKey) => {
      return (
        dateKey <= todayKey &&
        parseDateKey(dateKey) !== null &&
        isHabitScheduledOnDate(habit, dateKey)
      );
    })
  );

  if (completedSet.size === 0) {
    return { currentStreak: 0, bestStreak: 0 };
  }

  const sortedDates = [...completedSet].sort();
  const streakByDate = new Map();
  let bestStreak = 0;

  sortedDates.forEach((dateKey) => {
    const previousScheduledDate = getPreviousScheduledDateKey(dateKey, habit);
    const previousStreak = previousScheduledDate
      ? streakByDate.get(previousScheduledDate) || 0
      : 0;
    const streak = previousStreak + 1;

    streakByDate.set(dateKey, streak);
    bestStreak = Math.max(bestStreak, streak);
  });

  const todayIsScheduled = isHabitScheduledOnDate(habit, today);
  const currentAnchor = todayIsScheduled && completedSet.has(todayKey)
    ? todayKey
    : getPreviousScheduledDateKey(todayKey, habit);
  const currentStreak = currentAnchor
    ? streakByDate.get(currentAnchor) || 0
    : 0;

  return { currentStreak, bestStreak };
}
