import { useEffect, useState } from "react";
import { getLocalDateKey, parseDateKey } from "../utils/streakCalculator";

const createDefaultHabits = () => {
  const today = getLocalDateKey();

  return [
    {
      id: 1,
      name: "Morning Exercise",
      icon: "🏃",
      frequency: "Daily",
      selectedDays: [],
      completionDates: [],
      archived: false,
      createdAt: today,
    },
    {
      id: 2,
      name: "Read Books",
      icon: "📚",
      frequency: "Daily",
      selectedDays: [],
      completionDates: [],
      archived: false,
      createdAt: today,
    },
    {
      id: 3,
      name: "Drink Water",
      icon: "💧",
      frequency: "Daily",
      selectedDays: [],
      completionDates: [],
      archived: false,
      createdAt: today,
    },
    {
      id: 4,
      name: "Learn Coding",
      icon: "💻",
      frequency: "Daily",
      selectedDays: [],
      completionDates: [],
      archived: false,
      createdAt: today,
    },
  ];
};

function cleanCompletionDates(raw) {
  const valid = Array.isArray(raw)
    ? raw.filter((d) => typeof d === "string" && parseDateKey(d) !== null)
    : [];

  // Deduplicate and sort ascending
  return [...new Set(valid)].sort();
}

function getInitialHabits() {
  const today = getLocalDateKey();
  const savedHabits = localStorage.getItem("habitflow-habits");

  if (!savedHabits) return createDefaultHabits();

  try {
    const parsedHabits = JSON.parse(savedHabits);

    if (!Array.isArray(parsedHabits)) {
      return createDefaultHabits();
    }

    return parsedHabits.map((habit) => {
      const completionDates = cleanCompletionDates(habit.completionDates);

      // Resolve createdAt: use stored value if valid, else earliest completion, else today
      let createdAt = habit.createdAt;

      if (typeof createdAt !== "string" || parseDateKey(createdAt) === null) {
        createdAt = completionDates.length > 0 ? completionDates[0] : today;
      }

      const { completed: _removed, ...habitWithoutCompleted } = habit;
      void _removed;

      return {
        ...habitWithoutCompleted,
        selectedDays: Array.isArray(habit.selectedDays) ? habit.selectedDays : [],
        completionDates,
        archived: Boolean(habit.archived),
        createdAt,
      };
    });
  } catch {
    return createDefaultHabits();
  }
}

function useHabits() {
  const [habits, setHabits] = useState(getInitialHabits);

  useEffect(() => {
    localStorage.setItem("habitflow-habits", JSON.stringify(habits));
  }, [habits]);

  return [habits, setHabits];
}

export default useHabits;
