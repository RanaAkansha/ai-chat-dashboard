import {
  MessageSquare,
  Users,
  Zap,
  Clock,
  Activity,
  CheckCircle,
} from "lucide-react";

import StatCard from "../components/StatCard";
import ChatActivityChart from "../components/ChatActivityChart";
import ModelUsageChart from "../components/ModelUsageChart";
import ConversationTable from "../components/ConversationTable";
import ActiveUsers from "../components/ActiveUsers";

import dashboardData from "../data/dashboard.json";
import usersData from "../data/users.json";
import conversationsData from "../data/conversations.json";

// Icons can't be stored in JSON, so we map the string name to the actual component
const ICON_MAP = {
  MessageSquare,
  Users,
  Zap,
  Clock,
  Activity,
  CheckCircle,
};

const Dashboard = () => {
  const recentConversations = conversationsData.conversations.slice(0, 5);

  return (
    <div className="p-6 max-w-[1400px] mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-[#F4F4F5]">
          Dashboard
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          Overview of your AI chatbot performance
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {dashboardData.stats.map((stat) => {
          const IconComponent = ICON_MAP[stat.icon];
          return (
            <StatCard
              key={stat.id}
              title={stat.title}
              value={stat.value}
              icon={IconComponent}
              trend={stat.trend}
              percentage={stat.percentage}
              color={stat.color}
            />
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white dark:bg-[#18181B] border border-[#E5E7EB] dark:border-[#27272A] rounded-xl p-5">
          <h2 className="text-sm font-semibold text-[#111827] dark:text-[#F4F4F5] mb-1">
            Chat Activity
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
            Chats and tokens used over the last 7 days
          </p>
          <ChatActivityChart data={dashboardData.chatActivity} />
        </div>

        <div className="bg-white dark:bg-[#18181B] border border-[#E5E7EB] dark:border-[#27272A] rounded-xl p-5">
          <h2 className="text-sm font-semibold text-[#111827] dark:text-[#F4F4F5] mb-1">
            AI Model Usage
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
            Distribution by model this week
          </p>
          <ModelUsageChart data={dashboardData.modelUsage} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white dark:bg-[#18181B] border border-[#E5E7EB] dark:border-[#27272A] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[#111827] dark:text-[#F4F4F5]">
                Recent Conversations
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                Latest 5 conversations
              </p>
            </div>
          </div>
          <ConversationTable conversations={recentConversations} />
        </div>

        <div className="bg-white dark:bg-[#18181B] border border-[#E5E7EB] dark:border-[#27272A] rounded-xl p-5">
          <h2 className="text-sm font-semibold text-[#111827] dark:text-[#F4F4F5] mb-1">
            Top Active Users
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
            Most active users today
          </p>
          <ActiveUsers users={usersData.activeUsers} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
