import { useState } from "react";
import { Menu, Bell, Search } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import NotificationPanel from "./NotificationPanel";
import dashboardData from "../data/dashboard.json";

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
};

const getFormattedDate = () => {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
};

const Navbar = ({ onMobileMenuOpen, isDark, toggleTheme }) => {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const unreadCount = dashboardData.notifications.filter((n) => !n.read).length;

  return (
    // relative so the notification dropdown can position itself below the bell
    <header className="relative h-16 bg-white dark:bg-[#18181B] border-b border-[#E5E7EB] dark:border-[#27272A] flex items-center px-4 gap-4">
      <button
        onClick={onMobileMenuOpen}
        className="lg:hidden p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      <div className="hidden md:block flex-1 min-w-0">
        <p className="text-[15px] font-semibold text-[#111827] dark:text-[#F4F4F5] truncate">
          {getGreeting()}, Akansha 👋
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{getFormattedDate()}</p>
      </div>

      <div className="flex-1 md:flex-none" />

      {/* Search bar in the navbar is decorative; real filtering lives on Conversations page */}
      <div className="hidden sm:flex items-center gap-2 bg-gray-100 dark:bg-zinc-800 rounded-lg px-3 py-2 w-52 lg:w-64">
        <Search size={15} className="text-gray-400 flex-shrink-0" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 outline-none w-full"
        />
      </div>

      <div className="relative">
        <button
          onClick={() => setIsNotificationOpen(!isNotificationOpen)}
          className="relative p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
          aria-label="Notifications"
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        {isNotificationOpen && (
          <NotificationPanel onClose={() => setIsNotificationOpen(false)} />
        )}
      </div>

      <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />

      <div
        className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 cursor-pointer"
        title="Akansha Sharma"
      >
        <span className="text-white text-xs font-semibold">AS</span>
      </div>
    </header>
  );
};

export default Navbar;
