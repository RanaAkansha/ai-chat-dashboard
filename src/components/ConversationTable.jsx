const STATUS_STYLES = {
  Completed: "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400",
  Processing: "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400",
  Failed: "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400",
};

const MODEL_COLORS = {
  "GPT-4": "bg-blue-500",
  Claude: "bg-green-500",
  Gemini: "bg-amber-500",
  Llama: "bg-purple-500",
  Mistral: "bg-red-500",
};

const ConversationTable = ({ conversations }) => {
  if (conversations.length === 0) {
    return (
      <div className="py-12 text-center text-gray-400 dark:text-gray-500 text-sm">
        No conversations found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse">
        <thead>
          <tr className="border-b border-[#E5E7EB] dark:border-[#27272A]">
            {["Conv. ID", "User", "AI Model", "Tokens Used", "Status", "Time"].map(
              (heading) => (
                <th
                  key={heading}
                  className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 py-3 px-4 first:pl-0 last:pr-0 uppercase tracking-wide"
                >
                  {heading}
                </th>
              )
            )}
          </tr>
        </thead>

        <tbody>
          {conversations.map((conv) => {
            const statusStyle = STATUS_STYLES[conv.status] || STATUS_STYLES.Completed;
            const modelColor = MODEL_COLORS[conv.model] || "bg-gray-400";

            return (
              <tr
                key={conv.id}
                className="
                  border-b border-[#E5E7EB] dark:border-[#27272A] last:border-0
                  hover:bg-gray-50 dark:hover:bg-zinc-800/50
                  transition-colors duration-100
                "
              >
                <td className="py-3.5 px-4 pl-0">
                  <span className="text-sm font-mono text-gray-700 dark:text-gray-300">
                    {conv.id}
                  </span>
                </td>

                <td className="py-3.5 px-4">
                  <span className="text-sm text-[#111827] dark:text-[#F4F4F5] font-medium">
                    {conv.user}
                  </span>
                </td>

                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${modelColor}`} />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {conv.model}
                    </span>
                  </div>
                </td>

                <td className="py-3.5 px-4">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {conv.tokensUsed.toLocaleString()}
                  </span>
                </td>

                <td className="py-3.5 px-4">
                  <span
                    className={`
                      inline-flex items-center px-2.5 py-0.5
                      text-xs font-medium rounded-full
                      ${statusStyle}
                    `}
                  >
                    {conv.status}
                  </span>
                </td>

                <td className="py-3.5 px-4 pr-0">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {conv.time}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ConversationTable;
