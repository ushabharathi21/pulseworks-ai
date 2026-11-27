
import {
  LayoutDashboard,
  CheckSquare,
  ChartNoAxesColumn,
  Settings
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    {
      id: "dashboard",
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard
    },
    {
      id: "tasks",
      name: "My Tasks",
      path: "/tasks",
      icon: CheckSquare
    },
    {
      id: "analytics",
      name: "Analytics",
      path: "/analytics",
      icon: ChartNoAxesColumn
    },
    {
      id: "settings",
      name: "Settings",
      path: "/settings",
      icon: Settings
    }
  ];

  return (
    <aside className="sidebar">
      <h3>Workspace</h3>

      {menuItems.map((item) => {
        const Icon = item.icon;

        return (
          <NavLink
            key={item.id}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            <Icon size={18} />
            {item.name}
          </NavLink>
        );
      })}
    </aside>
  );
}

export default Sidebar;