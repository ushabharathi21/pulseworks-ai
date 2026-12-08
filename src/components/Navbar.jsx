
import { Bell, Search, User, LogOut } from "lucide-react";

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <h2>PulseWorks AI</h2>

      <div className="nav-right">
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Search tasks..." />
        </div>

        <Bell size={20} />

        <div className="profile">
          <User size={20} />
          <span>{user?.name || "User"}</span>
        </div>

        <button
          onClick={onLogout}
          title="Logout"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "8px 12px",
            border: "none",
            borderRadius: "6px",
            background: "#fee2e2",
            color: "#b91c1c",
            cursor: "pointer",
          }}
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
