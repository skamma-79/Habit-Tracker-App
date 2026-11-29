
import { NavLink } from "react-router-dom";
import { LayoutDashboard, ListChecks, ChartNoAxesColumn, Settings } from "lucide-react";

function Sidebar() {
  const links = [
    { name: "Today", path: "/", icon: LayoutDashboard },
    { name: "My Habits", path: "/habits", icon: ListChecks },
    { name: "Stats", path: "/stats", icon: ChartNoAxesColumn },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <aside className="sidebar">
      <h2 className="logo">HabitFlow.</h2>

      <nav>
        {links.map(({ name, path, icon: Icon }) => (
          <NavLink key={path} to={path} end={path === "/"}>
            <Icon size={19} />
            {name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
