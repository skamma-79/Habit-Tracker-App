import { useEffect, useState } from "react";
import { getLocalDateKey } from "../utils/streakCalculator";

const createDefaultHabits = () => [
  {
    id: 1,
    name: "Morning Exercise",
    icon: "🏃",
    frequency: "Daily",
    selectedDays: [],
    completed: false,
    completionDates: [],
    archived: false,
  },
  {
    id: 2,
    name: "Read Books",
    icon: "📚",
    frequency: "Daily",
    selectedDays: [],
    completed: false,
    completionDates: [],
    archived: false,
  },
  {
    id: 3,
    name: "Drink Water",
    icon: "💧",
    frequency: "Daily",
    selectedDays: [],
    completed: false,
    completionDates: [],
    archived: false,
  },
  {
    id: 4,
    name: "Learn Coding",
    icon: "💻",
    frequency: "Daily",
    selectedDays: [],
    completed: false,
    completionDates: [],
    archived: false,
  },
];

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
      const completionDates = Array.isArray(habit.completionDates)
        ? habit.completionDates
        : habit.completed
          ? [today]
          : [];

      return {
        ...habit,
        selectedDays: Array.isArray(habit.selectedDays) ? habit.selectedDays : [],
        completionDates,
        completed: completionDates.includes(today),
        archived: Boolean(habit.archived),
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
