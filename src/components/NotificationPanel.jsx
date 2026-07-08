import { useEffect, useRef } from "react";
import { X, AlertTriangle, CheckCircle, Info } from "lucide-react";
import dashboardData from "../data/dashboard.json";

const TYPE_CONFIG = {
  warning: {
    icon: AlertTriangle,
    iconColor: "text-amber-500",
    borderColor: "border-l-amber-400",
  },
  success: {
    icon: CheckCircle,
    iconColor: "text-green-500",
    borderColor: "border-l-green-400",
  },
  info: {
    icon: Info,
    iconColor: "text-blue-500",
    borderColor: "border-l-blue-400",
  },
};

const NotificationPanel = ({ onClose }) => {
  const notifications = dashboardData.notifications;
  const panelRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={panelRef}
      className="
        absolute right-0 top-full mt-2 z-50
        w-80 bg-white dark:bg-[#18181B]
        border border-[#E5E7EB] dark:border-[#27272A]
        rounded-xl shadow-lg overflow-hidden
      "
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E7EB] dark:border-[#27272A]">
        <h3 className="text-sm font-semibold text-[#111827] dark:text-[#F4F4F5]">
          Notifications
        </h3>
        <button
          onClick={onClose}
          className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded"
        >
          <X size={15} />
        </button>
      </div>

      <div className="max-h-80 overflow-y-auto scrollbar-thin">
        {notifications.map((notification) => {
          const config = TYPE_CONFIG[notification.type] || TYPE_CONFIG.info;
          const Icon = config.icon;

          return (
            <div
              key={notification.id}
              className={`
                flex items-start gap-3 px-4 py-3
                border-l-2 ${config.borderColor}
                ${
                  notification.read
                    ? "bg-transparent"
                    : "bg-gray-50 dark:bg-zinc-800/50"
                }
                border-b border-[#E5E7EB] dark:border-[#27272A] last:border-b-0
              `}
            >
              <Icon size={16} className={`${config.iconColor} mt-0.5 flex-shrink-0`} />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-700 dark:text-gray-300 leading-snug">
                  {notification.message}
                </p>
                <p className="text-[11px] text-gray-400 mt-1">{notification.time}</p>
              </div>
              {!notification.read && (
                <div className="w-2 h-2 rounded-full bg-primary mt-1 flex-shrink-0" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NotificationPanel;
