import { useState } from "react";
import { X } from "lucide-react";
import { getLocalDateKey } from "../utils/streakCalculator";

const weekdays = [
  "Monday", "Tuesday", "Wednesday",
  "Thursday", "Friday", "Saturday", "Sunday"
];

function HabitForm({ onSave, onClose, editingHabit }) {
  const [name, setName] = useState(editingHabit?.name ?? "");
  const [icon, setIcon] = useState(editingHabit?.icon ?? "🎯");
  const [frequency, setFrequency] = useState(editingHabit?.frequency ?? "Daily");
  const [selectedDays, setSelectedDays] = useState(
    editingHabit?.selectedDays ?? []
  );

  function toggleDay(day) {
    setSelectedDays((prev) =>
      prev.includes(day)
        ? prev.filter((item) => item !== day)
        : [...prev, day]
    );
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) return;

    if (frequency === "Specific Days" && selectedDays.length === 0) {
      alert("Please select at least one weekday.");
      return;
    }

    // For an existing habit, always keep its original createdAt.
    // For a new habit, set createdAt to today.
    const createdAt = editingHabit?.createdAt ?? getLocalDateKey();

    onSave({
      id: editingHabit?.id || Date.now(),
      name: name.trim(),
      icon,
      frequency,
      selectedDays: frequency === "Specific Days" ? selectedDays : [],
      completionDates: editingHabit?.completionDates || [],
      archived: editingHabit?.archived || false,
      createdAt,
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
          <option value="Daily">Daily</option>
          <option value="Specific Days">Specific Days</option>
        </select>

        {frequency === "Specific Days" && (
          <div className="weekday-options">
            <label>Select Weekdays</label>

            {weekdays.map((day) => (
              <label className="weekday-option" key={day}>
                <input
                  type="checkbox"
                  checked={selectedDays.includes(day)}
                  onChange={() => toggleDay(day)}
                />
                {day}
              </label>
            ))}
          </div>
        )}

        <button className="save-btn" type="submit">
          {editingHabit ? "Update Habit" : "Create Habit"}
        </button>
      </form>
    </div>
  );
}

export default HabitForm;
