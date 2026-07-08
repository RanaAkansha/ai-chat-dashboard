import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="bg-white dark:bg-zinc-800 border border-[#E5E7EB] dark:border-[#27272A] rounded-lg px-3 py-2 shadow-lg">
      <p className="text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="text-xs" style={{ color: entry.color }}>
          {entry.name === "chats" ? "Chats" : "Tokens"}: {entry.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

const ChatActivityChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" className="dark:stroke-zinc-700" />

        <XAxis
          dataKey="day"
          tick={{ fontSize: 12, fill: "#9CA3AF" }}
          axisLine={false}
          tickLine={false}
        />

        <YAxis
          tick={{ fontSize: 12, fill: "#9CA3AF" }}
          axisLine={false}
          tickLine={false}
          width={40}
        />

        <Tooltip content={<CustomTooltip />} />

        <Legend
          formatter={(value) => (value === "chats" ? "Chats" : "Tokens")}
          wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
        />

        {/* "monotone" produces a smooth curve between data points */}
        <Line
          type="monotone"
          dataKey="chats"
          stroke="#2563EB"
          strokeWidth={2}
          dot={{ r: 4, fill: "#2563EB", strokeWidth: 0 }}
          activeDot={{ r: 6 }}
        />

        <Line
          type="monotone"
          dataKey="tokens"
          stroke="#22C55E"
          strokeWidth={2}
          dot={{ r: 4, fill: "#22C55E", strokeWidth: 0 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default ChatActivityChart;
