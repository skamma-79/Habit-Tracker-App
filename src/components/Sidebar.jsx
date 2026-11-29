import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ListChecks,
  ChartNoAxesColumn,
  Settings,
  Sparkles,
} from "lucide-react";

function Sidebar() {
  const links = [
    { name: "Today", path: "/", icon: LayoutDashboard },
    { name: "My Habits", path: "/habits", icon: ListChecks },
    { name: "Stats", path: "/stats", icon: ChartNoAxesColumn },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <aside className="sidebar" aria-label="Main navigation">
      <h2 className="logo">
        <span className="logo-mark" aria-hidden="true">
          <Sparkles size={20} />
        </span>
        <span>HabitFlow</span>
      </h2>

      <nav>
        {links.map(({ name, path, icon: Icon }) => (
          <NavLink key={path} to={path} end={path === "/"} aria-label={name}>
            <Icon size={19} strokeWidth={2.1} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
