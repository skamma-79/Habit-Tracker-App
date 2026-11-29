
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HabitContext } from "../context/HabitContext";

function Settings() {
  const { user, setUser } = useContext(HabitContext);
  const [name, setName] = useState(user);
  const navigate = useNavigate();

  function handleSave(e) {
    e.preventDefault();

    if (name.trim()) {
      setUser(name.trim());
      alert("Profile updated successfully!");
    }
  }

  function handleLogout() {
    setUser("");
    navigate("/login", { replace: true });
  }

  return (
    <section>
      <h1>Settings</h1>
      <p className="muted">Manage your profile and account.</p>

      <form className="settings-form" onSubmit={handleSave}>
        <label>Your Name</label>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <button className="save-btn" type="submit">
          Save Changes
        </button>
      </form>

      <div className="logout-section">
        <h2>Account</h2>
        <p className="muted">Logged in as {user}</p>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </section>
  );
}

export default Settings;
