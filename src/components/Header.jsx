import { useContext } from "react";
import { Sparkles } from "lucide-react";
import { HabitContext } from "../context/HabitContextValue";

function Header() {
  const { user } = useContext(HabitContext);
  const firstName = user?.trim().split(/\s+/)[0] || "there";
  const initial = firstName.charAt(0).toUpperCase();

  return (
    <header className="header dashboard-greeting">
      <div className="dashboard-greeting-copy">
        <span className="dashboard-greeting-kicker">
          <Sparkles size={14} aria-hidden="true" />
          YOUR DAILY CHECK-IN
        </span>
        <h2>
          Hi, {firstName} <span aria-hidden="true">👋</span>
        </h2>
        <p>Let's make today a little better, one habit at a time.</p>
      </div>

      <div className="dashboard-greeting-side">
        <span className="dashboard-greeting-note">A fresh start, every day</span>
        <div className="avatar" aria-label={firstName}>
          {initial}
        </div>
      </div>
    </header>
  );
}

export default Header;
