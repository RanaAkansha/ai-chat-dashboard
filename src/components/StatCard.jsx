// Lookup avoids long ternary chains for each color variant
const COLOR_MAP = {
  blue: {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    icon: "text-blue-600 dark:text-blue-400",
  },
  green: {
    bg: "bg-green-50 dark:bg-green-950/30",
    icon: "text-green-600 dark:text-green-400",
  },
  yellow: {
    bg: "bg-amber-50 dark:bg-amber-950/30",
    icon: "text-amber-600 dark:text-amber-400",
  },
  purple: {
    bg: "bg-purple-50 dark:bg-purple-950/30",
    icon: "text-purple-600 dark:text-purple-400",
  },
};

const StatCard = ({ title, value, icon: Icon, trend, percentage, color }) => {
  const colorClasses = COLOR_MAP[color] || COLOR_MAP.blue;
  const isPositiveTrend = trend === "up";

  return (
    <div
      className="
        bg-white dark:bg-[#18181B]
        border border-[#E5E7EB] dark:border-[#27272A]
        rounded-xl p-5
        hover:shadow-md dark:hover:shadow-zinc-900
        transition-shadow duration-200
      "
    >
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {title}
        </p>
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${colorClasses.bg}`}>
          <Icon size={18} className={colorClasses.icon} />
        </div>
      </div>

      <p className="mt-3 text-2xl font-bold text-[#111827] dark:text-[#F4F4F5] tracking-tight">
        {value}
      </p>

      <div className="mt-2 flex items-center gap-1">
        <span
          className={`text-xs font-semibold ${
            isPositiveTrend ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"
          }`}
        >
          {isPositiveTrend ? "↑" : "↓"} {percentage}%
        </span>
        <span className="text-xs text-gray-400">vs last week</span>
      </div>
    </div>
  );
};

export default StatCard;
