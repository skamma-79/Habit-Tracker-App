import { useContext } from "react";
import { HabitContext } from "../context/HabitContextValue";

function Header() {
  const { user } = useContext(HabitContext);
  const firstName = user?.trim().split(/\\s+/)[0] || "there";
  const initial = firstName.charAt(0).toUpperCase();

  return (
    <header className="header">
      <div>
        <h2>Hi, {firstName} 👋</h2>
        <p>Let's make today a little better, one habit at a time.</p>
      </div>
      <div className="avatar" aria-label={firstName}>
        {initial}
      </div>
    </header>
  );
}

export default Header;
