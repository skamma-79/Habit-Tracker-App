
import { createContext, useState, useEffect } from "react";
import useHabits from "../hooks/useHabits";
import { getLocalDateKey } from "../utils/streakCalculator";

export const HabitContext = createContext();

export function HabitProvider({ children }) {
  const [habits, setHabits] = useHabits();

  const [user, setUser] = useState(() => {
    return localStorage.getItem("habitflow-user") || "";
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("habitflow-theme") || "dark";
  });

  useEffect(() => {
    localStorage.setItem("habitflow-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("habitflow-user", user);
  }, [user]);

  function addHabit(habit) {
    setHabits(prev => [...prev, habit]);
  }

  function updateHabit(updatedHabit) {
    setHabits(prev =>
      prev.map(h => h.id === updatedHabit.id ? updatedHabit : h)
    );
  }

  function deleteHabit(id) {
    setHabits(prev => prev.filter(h => h.id !== id));
  }

  function archiveHabit(id) {
    setHabits(prev =>
      prev.map(h => h.id === id ? { ...h, archived: true } : h)
    );
  }

  function toggleHabit(id) {
    const today = getLocalDateKey();

    setHabits(prev =>
      prev.map(h => {
        if (h.id !== id) return h;

        const completionDates = h.completionDates || [];
        const alreadyCompleted = completionDates.includes(today);

        const updatedDates = alreadyCompleted
          ? completionDates.filter(date => date !== today)
          : [...completionDates, today];

        return {
          ...h,
          completionDates: updatedDates,
          completed: !alreadyCompleted,
        };
      })
    );
  }

  function saveHabit(habit) {
    const exists = habits.some(h => h.id === habit.id);

    if (exists) {
      updateHabit(habit);
    } else {
      addHabit(habit);
    }
  }

  return (
    <HabitContext.Provider
      value={{
        habits,
        addHabit,
        updateHabit,
        deleteHabit,
        archiveHabit,
        toggleHabit,
        saveHabit,
        user,
        theme,
        setTheme,
        setUser,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}
