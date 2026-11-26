
import {
  LayoutDashboard,
  CheckSquare,
  Clock,
  Settings
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>Workspace</h3>

      <a className="active">
        <LayoutDashboard size={18} />
        Dashboard
      </a>

      <a>
        <CheckSquare size={18} />
        My Tasks
      </a>

      <a>
        <Clock size={18} />
        Pending
      </a>

      <a>
        <Settings size={18} />
        Settings
      </a>
    </aside>
  );
}

export default Sidebar;
