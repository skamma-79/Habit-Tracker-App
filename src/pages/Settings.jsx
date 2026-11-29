
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HabitContext } from "../context/HabitContextValue";

function Settings() {
    const { user, setUser, theme, setTheme } = useContext(HabitContext);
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
        <section className="settings-page">
            <div className="settings-header">
                <h1>Settings</h1>
                <p className="muted">Manage your profile and account.</p>
            </div>

            <div className="theme-section">
                <h2>Appearance</h2>
                <p className="muted">Choose your preferred theme.</p>

                <button
                    className="save-btn"
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                >
                    Switch to {theme === "dark" ? "Light" : "Dark"} Mode
                </button>
            </div>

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
