import { useState, useEffect, useCallback } from "react";
import { HabitContext } from "./HabitContextValue";
import useHabits from "../hooks/useHabits";
import { getLocalDateKey } from "../utils/streakCalculator";

function computeTodayKey() {
  return getLocalDateKey();
}

export function HabitProvider({ children }) {
  const [habits, setHabits] = useHabits();

  const [user, setUser] = useState(() => {
    return localStorage.getItem("habitflow-user") || "";
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("habitflow-theme") || "light";
  });

  // todayKey updates at local midnight and whenever the tab regains focus,
  // so "today" never goes stale after the clock ticks past midnight.
  const [todayKey, setTodayKey] = useState(computeTodayKey);

  const refreshTodayKey = useCallback(() => {
    setTodayKey(computeTodayKey());
  }, []);

  useEffect(() => {
    // Schedule a refresh at the next local midnight.
    function scheduleNextMidnight() {
      const now = new Date();
      const msUntilMidnight =
        new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() -
        now.getTime();

      return setTimeout(() => {
        refreshTodayKey();
        scheduleNextMidnight();
      }, msUntilMidnight + 50); // +50 ms so we're safely past midnight
    }

    const timerId = scheduleNextMidnight();

    return () => clearTimeout(timerId);
  }, [refreshTodayKey]);

  useEffect(() => {
    // Also refresh when the user switches back to this tab.
    function handleVisibility() {
      if (document.visibilityState === "visible") {
        refreshTodayKey();
      }
    }

    document.addEventListener("visibilitychange", handleVisibility);

    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [refreshTodayKey]);

  useEffect(() => {
    localStorage.setItem("habitflow-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("habitflow-user", user);
  }, [user]);

  function addHabit(habit) {
    setHabits((prev) => [...prev, habit]);
  }

  function updateHabit(updatedHabit) {
    setHabits((prev) =>
      prev.map((h) => (h.id === updatedHabit.id ? updatedHabit : h))
    );
  }

  function deleteHabit(id) {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }

  function archiveHabit(id) {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, archived: true } : h))
    );
  }

  function toggleHabit(id) {
    const today = getLocalDateKey();

    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;

        const completionDates = h.completionDates || [];
        const alreadyCompleted = completionDates.includes(today);

        const updatedDates = alreadyCompleted
          ? completionDates.filter((date) => date !== today)
          : [...completionDates, today];

        return {
          ...h,
          completionDates: updatedDates,
        };
      })
    );
  }

  function saveHabit(habit) {
    const exists = habits.some((h) => h.id === habit.id);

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
        todayKey,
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
