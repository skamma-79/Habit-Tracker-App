
import { useEffect, useState } from "react";

function useHabits() {
  const [habits, setHabits] = useState(() => {
    const savedHabits = localStorage.getItem("habitflow-habits");

    return savedHabits
      ? JSON.parse(savedHabits)
      : [
          { id: 1, name: "Morning Exercise", icon: "🏃", frequency: "Daily", completed: false },
          { id: 2, name: "Read Books", icon: "📚", frequency: "Daily", completed: false },
          { id: 3, name: "Drink Water", icon: "💧", frequency: "Daily", completed: true },
          { id: 4, name: "Learn Coding", icon: "💻", frequency: "Daily", completed: false },
        ];
  });

  useEffect(() => {
    localStorage.setItem("habitflow-habits", JSON.stringify(habits));
  }, [habits]);

  return [habits, setHabits];
}

export default useHabits;
