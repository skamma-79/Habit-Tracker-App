const HABIT_COLOR_CLASSES = [
  "habit-tone-blue",
  "habit-tone-rose",
  "habit-tone-lavender",
  "habit-tone-mint",
];

export function getHabitColorClass(habitId) {
  const value = String(habitId ?? "");

  if (!value) return HABIT_COLOR_CLASSES[0];

  const numericId = Number(value);
  let index;

  if (Number.isSafeInteger(numericId) && numericId > 0) {
    index = (numericId - 1) % HABIT_COLOR_CLASSES.length;
  } else {
    let hash = 0;

    for (let i = 0; i < value.length; i += 1) {
      hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
    }

    index = hash % HABIT_COLOR_CLASSES.length;
  }

  return HABIT_COLOR_CLASSES[index];
}
