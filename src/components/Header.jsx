import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ChartNoAxesColumn,
  House,
  ListChecks,
  Menu,
  Settings,
  Sprout,
  X,
} from "lucide-react";
import { HabitContext } from "../context/HabitContextValue";

const menuLinks = [
  { label: "Today", to: "/", icon: House, end: true },
  { label: "My Habits", to: "/habits", icon: ListChecks },
  { label: "Statistics", to: "/stats", icon: ChartNoAxesColumn },
  { label: "Settings", to: "/settings", icon: Settings },
];

function Header() {
  const { user } = useContext(HabitContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const firstName = user?.trim().split(/\\s+/)[0] || "there";
  const initial = firstName.charAt(0).toUpperCase();

  return (
    <header className="dashboard-hero">
      <div className="dashboard-hero-toolbar">
        <div className="hero-menu-wrap">
          <button
            type="button"
            className="hero-menu-button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="dashboard-quick-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={25} />}
          </button>

          {menuOpen && (
            <nav className="hero-menu-panel" id="dashboard-quick-menu" aria-label="Quick navigation">
              <span className="hero-menu-label">YOUR SPACE</span>
              {menuLinks.map(({ label, to, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => isActive ? "hero-menu-link active" : "hero-menu-link"}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          )}
        </div>

        <Link
          to="/settings"
          className="hero-profile-button"
          aria-label={`Open profile settings for ${firstName}`}
          title={`Profile: ${firstName}`}
        >
          <span>{initial}</span>
        </Link>
      </div>

      <div className="dashboard-hero-copy">
        <span className="hero-welcome-label">WELCOME BACK, {firstName.toUpperCase()}</span>
        <h1>Create your goal for your future.</h1>
        <p>Build small habits today. Make a better version of yourself every day.</p>
      </div>

      <div className="dashboard-hero-art" aria-hidden="true">
        <span className="hero-art-circle hero-art-circle-one" />
        <span className="hero-art-circle hero-art-circle-two" />
        <div className="hero-art-sprout">
          <Sprout size={76} strokeWidth={1.35} />
        </div>
        <span className="hero-art-spark hero-art-spark-one">✦</span>
        <span className="hero-art-spark hero-art-spark-two">✧</span>
      </div>
    </header>
  );
}

export default Header;
