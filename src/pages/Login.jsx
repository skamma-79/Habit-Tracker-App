
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { HabitContext } from "../context/HabitContextValue";

function Login() {
  const [name, setName] = useState("");
  const { setUser } = useContext(HabitContext);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) return;

    setUser(name.trim());
    navigate("/", { replace: true });
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Welcome to HabitFlow</h1>
        <p>Enter your name to continue.</p>

        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <button className="save-btn" type="submit">
          Continue
        </button>
      </form>
    </div>
  );
}

export default Login;
