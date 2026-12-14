export function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return year + "-" + month + "-" + day;
}

export function parseDateKey(dateKey) {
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

/** Returns the habit's start date key: createdAt if valid, else today. */
export function getHabitStartKey(habit) {
  if (typeof habit.createdAt === "string" && parseDateKey(habit.createdAt)) {
    return habit.createdAt;
  }

  return getLocalDateKey();
}

/**
 * Returns the status of a habit on a given date key.
 *
 * Order of precedence:
 *   1. Invalid date or future date → "not-scheduled"
 *   2. Not scheduled on that weekday  → "not-scheduled"
 *   3. Completed                      → "completed"
 *   4. Before the habit's start date  → "not-scheduled"
 *   5. Otherwise                      → "missed"
 */
export function getHabitDayStatus(habit, dateKey) {
  const todayKey = getLocalDateKey();

  // 1. Invalid or future
  const date = parseDateKey(dateKey);

  if (!date || dateKey > todayKey) {
    return "not-scheduled";
  }

  // 2. Not on this weekday's schedule
  if (!isHabitScheduledOnDate(habit, date)) {
    return "not-scheduled";
  }

  const completionDates = Array.isArray(habit.completionDates)
    ? habit.completionDates
    : [];

  // 3. Completed
  if (completionDates.includes(dateKey)) {
    return "completed";
  }

  // 4. Before the habit existed
  const startKey = getHabitStartKey(habit);

  if (dateKey < startKey) {
    return "not-scheduled";
  }

  // 5. Scheduled day that was missed
  return "missed";
}

/**
 * Returns an array of `days` date keys ending today (oldest first).
 */
export function getRecentDateKeys(days) {
  const todayKey = getLocalDateKey();
  const result = [];

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    result.push(getLocalDateKey(d));
  }

  // Defensive: ensure today is last (clock skew guard)
  if (result[result.length - 1] !== todayKey) {
    result.push(todayKey);
  }

  return result;
}

/**
 * Computes stats for a habit over the last `days` days.
 *
 * Returns:
 *   history        – array of { key, status } for each day
 *   scheduledDays  – count of days that are not "not-scheduled"
 *   completedDays  – count of "completed" days
 *   percentage     – Math.round(completedDays / scheduledDays * 100), or 0
 */
export function getHabitPeriodStats(habit, days) {
  const dateKeys = getRecentDateKeys(days);
  const history = dateKeys.map((key) => ({
    key,
    status: getHabitDayStatus(habit, key),
  }));

  const scheduledDays = history.filter((d) => d.status !== "not-scheduled").length;
  const completedDays = history.filter((d) => d.status === "completed").length;
  const percentage = scheduledDays
    ? Math.round((completedDays / scheduledDays) * 100)
    : 0;

  return { history, scheduledDays, completedDays, percentage };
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
