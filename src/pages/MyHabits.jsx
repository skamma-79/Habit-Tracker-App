import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Archive, RotateCcw, Trash2 } from "lucide-react";

import { HabitContext } from "../context/HabitContextValue";
import HabitForm from "../components/HabitForm";
import ConfirmModal from "../components/ConfirmModal";
import EmptyState from "../components/EmptyState";
import { getHabitColorClass } from "../utils/habitColor";

function MyHabits() {
  const { habits, saveHabit, archiveHabit, updateHabit, deleteHabit } =
    useContext(HabitContext);

  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [habitToDelete, setHabitToDelete] = useState(null);

  const activeHabits = habits.filter((habit) => !habit.archived);
  const archivedHabits = habits.filter((habit) => habit.archived);

  function openEdit(habit) {
    setEditingHabit(habit);
    setShowForm(true);
  }

  function restoreHabit(habit) {
    updateHabit({ ...habit, archived: false });
  }

  function confirmDelete() {
    if (habitToDelete) deleteHabit(habitToDelete.id);
    setHabitToDelete(null);
  }

  function renderHabit(habit) {
    return (
      <div className={`habit-row habit-tone ${getHabitColorClass(habit.id)}`} key={habit.id}>
        <div className="habit-card">
          <div className="habit-info">
            <span className="habit-icon">{habit.icon}</span>
            <div>
              <h3>
                <Link className="habit-details-link" to={`/habits/${habit.id}`}>
                  {habit.name}
                </Link>
              </h3>
              <p>
                {habit.frequency}
                {habit.frequency === "Specific Days" &&
                  ` • ${habit.selectedDays?.join(", ") || "No days selected"}`}
              </p>
              <Link className="habit-view-link" to={`/habits/${habit.id}`}>
                View details
              </Link>
            </div>
          </div>
        </div>

        <div className="habit-actions">
          {!habit.archived ? (
            <>
              <button onClick={() => openEdit(habit)} title="Edit" aria-label={`Edit ${habit.name}`}>
                <Pencil size={17} />
              </button>
              <button onClick={() => archiveHabit(habit.id)} title="Archive" aria-label={`Archive ${habit.name}`}>
                <Archive size={17} />
              </button>
            </>
          ) : (
            <button onClick={() => restoreHabit(habit)} title="Restore" aria-label={`Restore ${habit.name}`}>
              <RotateCcw size={17} />
            </button>
          )}

          <button
            onClick={() => setHabitToDelete(habit)}
            title="Delete"
            aria-label={`Delete ${habit.name}`}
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
          <EmptyState
            title="No active habits"
            message="Add a new habit to start building your routine."
            actionLabel="Add habit"
            onAction={() => {
              setEditingHabit(null);
              setShowForm(true);
            }}
          />
        ) : (
          activeHabits.map(renderHabit)
        )}
      </section>

      <section className="today-section" style={{ marginTop: "25px" }}>
        <h2>Archived Habits ({archivedHabits.length})</h2>
        {archivedHabits.length === 0 ? (
          <EmptyState
            title="No archived habits"
            message="Habits you archive will appear here. You can restore them anytime."
          />
        ) : (
          archivedHabits.map(renderHabit)
        )}
      </section>

      {showForm && (
        <HabitForm
          key={editingHabit?.id ?? "new"}
          onSave={saveHabit}
          editingHabit={editingHabit}
          onClose={() => {
            setShowForm(false);
            setEditingHabit(null);
          }}
        />
      )}

      {habitToDelete && (
        <ConfirmModal
          title="Delete this habit?"
          message={`“${habitToDelete.name}” and its completion history will be permanently deleted.`}
          confirmLabel="Delete habit"
          onCancel={() => setHabitToDelete(null)}
          onConfirm={confirmDelete}
          danger
        />
      )}
    </>
  );
}

export default MyHabits;
