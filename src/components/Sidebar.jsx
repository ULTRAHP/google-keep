import { useState } from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuClass = ({ isActive }) =>
    `flex items-center gap-3 px-6 py-4 text-lg transition-all duration-200 ${
      isActive
        ? "bg-indigo-100 text-yellow-500 font-semibold rounded-r-full"
        : "hover:bg-gray-100 text-black"
    }`;

  return (
    <>
      {/* Mobile Hamburger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 bg-white shadow-md p-2 rounded-lg"
      >
        ☰
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/40 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static top-0 left-0 z-50
          w-72 min-h-screen bg-white border-r border-gray-300
          transform transition-transform duration-300
          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b">
          <h2 className="font-bold text-yellow-500 text-lg">
            Harsh Keep
          </h2>

          <button
            onClick={() => setIsOpen(false)}
            className="text-xl"
          >
            ✕
          </button>
        </div>

        <nav className="mt-5">
          <NavLink
            to="/"
            className={menuClass}
            onClick={() => setIsOpen(false)}
          >
            <span>📝</span>
            <span>Notes</span>
          </NavLink>

          <NavLink
            to="/reminders"
            className={menuClass}
            onClick={() => setIsOpen(false)}
          >
            <span>🔔</span>
            <span>Reminders</span>
          </NavLink>

          <NavLink
            to="/labels"
            className={menuClass}
            onClick={() => setIsOpen(false)}
          >
            <span>✏️</span>
            <span>Edit Labels</span>
          </NavLink>

          <NavLink
            to="/archive"
            className={menuClass}
            onClick={() => setIsOpen(false)}
          >
            <span>📦</span>
            <span>Archive</span>
          </NavLink>

          <NavLink
            to="/trash"
            className={menuClass}
            onClick={() => setIsOpen(false)}
          >
            <span>🗑️</span>
            <span>Trash</span>
          </NavLink>
        </nav>

        <div className="absolute bottom-5 left-6 text-gray-400 text-sm">
          Harsh Keep v1.0
        </div>
      </aside>
    </>
  );
}

export default Sidebar;