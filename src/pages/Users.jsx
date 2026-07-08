import { useState } from "react";
import SearchBar from "../components/SearchBar";
import usersData from "../data/users.json";

const STATUS_STYLES = {
  Active: "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400",
  Inactive: "bg-gray-100 text-gray-600 dark:bg-zinc-800 dark:text-gray-400",
};

const ROLE_STYLES = {
  Admin: "bg-purple-50 text-purple-700 dark:bg-purple-950/30 dark:text-purple-400",
  Developer: "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400",
  Analyst: "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400",
  Viewer: "bg-gray-50 text-gray-600 dark:bg-zinc-800/50 dark:text-gray-400",
};

const Users = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const allUsers = usersData.allUsers;

  const filteredUsers = allUsers.filter((user) => {
    const query = searchQuery.toLowerCase();
    return (
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query)
    );
  });

  const totalUsers = allUsers.length;
  const activeUsers = allUsers.filter((u) => u.status === "Active").length;
  const enterpriseUsers = allUsers.filter((u) => u.plan === "Enterprise").length;

  return (
    <div className="p-6 max-w-[1400px] mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-[#F4F4F5]">
          Users
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          Manage and view all registered users
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard label="Total Users" value={totalUsers} />
        <SummaryCard label="Active Users" value={activeUsers} />
        <SummaryCard label="Enterprise Plan" value={enterpriseUsers} />
      </div>

      <div className="flex items-center justify-between gap-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by name or email..."
        />
        <span className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
          {filteredUsers.length} of {totalUsers} users
        </span>
      </div>

      <div className="bg-white dark:bg-[#18181B] border border-[#E5E7EB] dark:border-[#27272A] rounded-xl p-5">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse">
            <thead>
              <tr className="border-b border-[#E5E7EB] dark:border-[#27272A]">
                {["User", "Role", "Plan", "Status", "Total Chats", "Tokens Used", "Joined"].map(
                  (heading) => (
                    <th
                      key={heading}
                      className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 py-3 px-4 first:pl-0 uppercase tracking-wide"
                    >
                      {heading}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => {
                const statusStyle = STATUS_STYLES[user.status] || STATUS_STYLES.Active;
                const roleStyle = ROLE_STYLES[user.role] || ROLE_STYLES.Viewer;

                return (
                  <tr
                    key={user.id}
                    className="border-b border-[#E5E7EB] dark:border-[#27272A] last:border-0 hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors"
                  >
                    <td className="py-3.5 px-4 pl-0">
                      <div>
                        <p className="text-sm font-medium text-[#111827] dark:text-[#F4F4F5]">
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {user.email}
                        </p>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full ${roleStyle}`}>
                        {user.role}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {user.plan}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full ${statusStyle}`}>
                        {user.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {user.totalChats.toLocaleString()}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {user.tokensUsed}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(user.joined).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredUsers.length === 0 && (
            <div className="py-12 text-center text-gray-400 dark:text-gray-500 text-sm">
              No users found matching "{searchQuery}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SummaryCard = ({ label, value }) => (
  <div className="bg-white dark:bg-[#18181B] border border-[#E5E7EB] dark:border-[#27272A] rounded-xl p-5">
    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
      {label}
    </p>
    <p className="text-3xl font-bold text-[#111827] dark:text-[#F4F4F5] mt-2">{value}</p>
  </div>
);

export default Users;
