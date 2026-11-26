
import {
  LayoutDashboard,
  CheckSquare,
  Clock
} from "lucide-react";

function Sidebar({ activePage, onNavigate }) {
  const menuItems = [
    { id: "dashboard", name: "Dashboard", icon: LayoutDashboard },
    { id: "tasks", name: "My Tasks", icon: CheckSquare },
    { id: "pending", name: "Pending", icon: Clock }
  ];

  return (
    <aside className="sidebar">
      <h3>Workspace</h3>

      {menuItems.map((item) => {
        const Icon = item.icon;

        return (
          <a
            key={item.id}
            href="#"
            className={activePage === item.id ? "active" : ""}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(item.id);
            }}
          >
            <Icon size={18} />
            {item.name}
          </a>
        );
      })}
    </aside>
  );
}

export default Sidebar;
