
import { useState, useEffect } from "react";
import { X } from "lucide-react";

function HabitForm({ onSave, onClose, editingHabit }) {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("🎯");
  const [frequency, setFrequency] = useState("Daily");

  useEffect(() => {
    if (editingHabit) {
      setName(editingHabit.name);
      setIcon(editingHabit.icon);
      setFrequency(editingHabit.frequency);
    }
  }, [editingHabit]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) return;

    onSave({
      id: editingHabit?.id || Date.now(),
      name: name.trim(),
      icon,
      frequency,
      completed: editingHabit?.completed || false,
      archived: editingHabit?.archived || false,
    });

    onClose();
  }

  return (
    <div className="modal-overlay">
      <form className="habit-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <h2>{editingHabit ? "Edit Habit" : "Add New Habit"}</h2>
          <button type="button" onClick={onClose}>
            <X />
          </button>
        </div>

        <label>Habit Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Read Books"
          required
        />

        <label>Choose Icon</label>
        <input
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
          maxLength={4}
        />

        <label>Frequency</label>
        <select
          value={frequency}
          onChange={(e) => setFrequency(e.target.value)}
        >
          <option>Daily</option>
          <option>Weekly</option>
        </select>

        <button className="save-btn" type="submit">
          {editingHabit ? "Update Habit" : "Create Habit"}
        </button>
      </form>
    </div>
  );
}

export default HabitForm;
