import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  Bot,
  X,
} from "lucide-react";

// Array-driven nav makes it trivial to add or reorder links without touching JSX
const NAV_LINKS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/conversations", label: "Conversations", icon: MessageSquare },
  { to: "/users", label: "Users", icon: Users },
  { to: "/settings", label: "Settings", icon: Settings },
];

const Sidebar = ({ isCollapsed, onToggleCollapse, isMobileOpen, onMobileClose }) => {
  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={`
          fixed z-30 inset-y-0 left-0 flex flex-col
          bg-white dark:bg-[#18181B]
          border-r border-[#E5E7EB] dark:border-[#27272A]
          transition-all duration-300 ease-in-out
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:relative lg:translate-x-0
          ${isCollapsed ? "lg:w-16" : "lg:w-60"}
          w-60
        `}
      >
        <div
          className={`
            flex items-center h-16 px-4 border-b border-[#E5E7EB] dark:border-[#27272A]
            ${isCollapsed ? "lg:justify-center" : "justify-between"}
          `}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
              <Bot size={18} className="text-white" />
            </div>
            {!isCollapsed && (
              <span className="font-semibold text-[15px] text-[#111827] dark:text-[#F4F4F5] tracking-tight">
                ChatAnalytics
              </span>
            )}
          </div>

          <button
            onClick={onMobileClose}
            className="lg:hidden p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto scrollbar-thin">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={onMobileClose}
                title={isCollapsed ? link.label : undefined}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-2.5 rounded-lg
                  transition-colors duration-150 group
                  ${
                    isActive
                      ? "bg-blue-50 dark:bg-blue-950/40 text-primary font-medium"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-gray-900 dark:hover:text-gray-100"
                  }
                  ${isCollapsed ? "lg:justify-center" : ""}
                `}
              >
                <Icon size={18} className="flex-shrink-0" />
                {!isCollapsed && <span className="text-sm">{link.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden lg:flex p-3 border-t border-[#E5E7EB] dark:border-[#27272A]">
          <button
            onClick={onToggleCollapse}
            className={`
              flex items-center gap-2 w-full px-3 py-2 rounded-lg
              text-gray-500 dark:text-gray-400
              hover:bg-gray-100 dark:hover:bg-zinc-800
              hover:text-gray-800 dark:hover:text-gray-200
              transition-colors duration-150 text-sm
              ${isCollapsed ? "justify-center" : ""}
            `}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            {!isCollapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
