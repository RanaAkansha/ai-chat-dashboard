const ActiveUsers = ({ users }) => {
  return (
    <div className="space-y-4">
      {users.map((user) => (
        <div key={user.id} className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0"
            style={{ backgroundColor: user.color }}
          >
            {user.initials}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-medium text-[#111827] dark:text-[#F4F4F5] truncate">
                {user.name}
              </p>
              <span className="text-xs text-gray-500 dark:text-gray-400 ml-2 flex-shrink-0">
                {user.chatsToday} chats
              </span>
            </div>

            <div className="h-1.5 bg-gray-100 dark:bg-zinc-700 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${user.activityPercent}%`,
                  backgroundColor: user.color,
                }}
              />
            </div>
          </div>

          <span className="text-xs font-medium text-gray-500 dark:text-gray-400 w-9 text-right flex-shrink-0">
            {user.activityPercent}%
          </span>
        </div>
      ))}
    </div>
  );
};

export default ActiveUsers;
