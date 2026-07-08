import { useState } from "react";
import SearchBar from "../components/SearchBar";
import ConversationTable from "../components/ConversationTable";
import conversationsData from "../data/conversations.json";

const STATUS_FILTERS = ["All", "Completed", "Processing", "Failed"];

const Conversations = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const allConversations = conversationsData.conversations;

  const filteredConversations = allConversations.filter((conv) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      conv.id.toLowerCase().includes(query) ||
      conv.user.toLowerCase().includes(query) ||
      conv.model.toLowerCase().includes(query);
    const matchesStatus = statusFilter === "All" || conv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 max-w-[1400px] mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-[#F4F4F5]">
          Conversations
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          All {allConversations.length} conversations — search and filter below
        </p>
      </div>

      <div className="bg-white dark:bg-[#18181B] border border-[#E5E7EB] dark:border-[#27272A] rounded-xl p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by ID, user, or model..."
          />

          <div className="flex items-center gap-2 flex-wrap">
            {STATUS_FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setStatusFilter(filter)}
                className={`
                  px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150
                  ${
                    statusFilter === filter
                      ? "bg-primary text-white"
                      : "bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-zinc-700"
                  }
                `}
              >
                {filter}
              </button>
            ))}
          </div>

          <span className="text-sm text-gray-500 dark:text-gray-400 ml-auto whitespace-nowrap">
            {filteredConversations.length} results
          </span>
        </div>
      </div>

      <div className="bg-white dark:bg-[#18181B] border border-[#E5E7EB] dark:border-[#27272A] rounded-xl p-5">
        <ConversationTable conversations={filteredConversations} />
      </div>
    </div>
  );
};

export default Conversations;
