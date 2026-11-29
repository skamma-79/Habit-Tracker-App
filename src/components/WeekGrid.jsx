
import { Check } from "lucide-react";

function WeekGrid() {
  const days = [
    { name: "Mon", done: true },
    { name: "Tue", done: true },
    { name: "Wed", done: false },
    { name: "Thu", done: false },
    { name: "Fri", done: false },
    { name: "Sat", done: false },
    { name: "Sun", done: false },
  ];

  return (
    <div className="week-card">
      <div className="section-heading">
        <h3>Weekly Progress</h3>
        <span>2 / 7 Days</span>
      </div>

      <div className="week-grid">
        {days.map(day => (
          <div className="day-box" key={day.name}>
            <span>{day.name}</span>
            <div className={day.done ? "day-done" : "day-pending"}>
              {day.done ? <Check size={15} /> : ""}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeekGrid;
