
import { createContext, useState, useEffect } from "react";
import useHabits from "../hooks/useHabits";

export const HabitContext = createContext();

export function HabitProvider({ children }) {
  const [habits, setHabits] = useHabits();

  const [user, setUser] = useState(() => {
    return localStorage.getItem("habitflow-user") || "";
  });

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
    setHabits(prev =>
      prev.map(h =>
        h.id === id ? { ...h, completed: !h.completed } : h
      )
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
        setUser,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}
