
import { useContext, useState } from "react";
import { Pencil, Archive, RotateCcw, Trash2 } from "lucide-react";

import { HabitContext } from "../context/HabitContext";
import HabitForm from "../components/HabitForm";

function MyHabits() {
  const {
    habits,
    saveHabit,
    archiveHabit,
    updateHabit,
    deleteHabit,
  } = useContext(HabitContext);

  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);

  const activeHabits = habits.filter((habit) => !habit.archived);
  const archivedHabits = habits.filter((habit) => habit.archived);

  function openEdit(habit) {
    setEditingHabit(habit);
    setShowForm(true);
  }

  function restoreHabit(habit) {
    updateHabit({ ...habit, archived: false });
  }

  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this habit?")) {
      deleteHabit(id);
    }
  }

  function renderHabit(habit) {
    return (
      <div className="habit-row" key={habit.id}>
        <div className="habit-card">
          <div className="habit-info">
            <span className="habit-icon">{habit.icon}</span>
            <div>
              <h3>{habit.name}</h3>
              <p>
                {habit.frequency}
                {habit.frequency === "Specific Days" &&
                  ` • ${habit.selectedDays?.join(", ") || "No days selected"}`}
              </p>
            </div>
          </div>
        </div>

        <div className="habit-actions">
          {!habit.archived ? (
            <>
              <button onClick={() => openEdit(habit)} title="Edit">
                <Pencil size={17} />
              </button>
              <button
                onClick={() => archiveHabit(habit.id)}
                title="Archive"
              >
                <Archive size={17} />
              </button>
            </>
          ) : (
            <button onClick={() => restoreHabit(habit)} title="Restore">
              <RotateCcw size={17} />
            </button>
          )}

          <button
            onClick={() => handleDelete(habit.id)}
            title="Delete"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="section-heading">
        <div>
          <h1>My Habits</h1>
          <p className="muted">Manage all your habits in one place.</p>
        </div>

        <button
          className="add-btn"
          onClick={() => {
            setEditingHabit(null);
            setShowForm(true);
          }}
        >
          + Add Habit
        </button>
      </div>

      <section className="today-section">
        <h2>Active Habits ({activeHabits.length})</h2>

        {activeHabits.length === 0 ? (
          <p>No active habits found.</p>
        ) : (
          activeHabits.map(renderHabit)
        )}
      </section>

      <section className="today-section" style={{ marginTop: "25px" }}>
        <h2>Archived Habits ({archivedHabits.length})</h2>

        {archivedHabits.length === 0 ? (
          <p>No archived habits.</p>
        ) : (
          archivedHabits.map(renderHabit)
        )}
      </section>

      {showForm && (
        <HabitForm
          onSave={saveHabit}
          editingHabit={editingHabit}
          onClose={() => {
            setShowForm(false);
            setEditingHabit(null);
          }}
        />
      )}
    </>
  );
}

export default MyHabits;
