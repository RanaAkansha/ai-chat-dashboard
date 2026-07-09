import { useState } from "react";
import { Save, Check } from "lucide-react";

const DEFAULT_SETTINGS = {
  name: "Akansha Sharma",
  email: "akansha@example.com",
  company: "ChatAnalytics Inc.",
  notifications: true,
  emailAlerts: false,
  tokenWarningThreshold: "80",
  defaultModel: "GPT-4",
  dataRefreshRate: "30",
};

const Settings = ({ isDark, toggleTheme }) => {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("userSettings");
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      // Fallback to defaults if localStorage contains malformed data
      return DEFAULT_SETTINGS;
    }
  });
  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (field, value) => {
    setSettings({ ...settings, [field]: value });
  };

  const handleSave = () => {
    localStorage.setItem("userSettings", JSON.stringify(settings));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-[#F4F4F5]">
          Settings
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          Manage your profile and dashboard preferences
        </p>
      </div>

      <SettingsSection title="Profile" description="Your personal information">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="Full Name"
            value={settings.name}
            onChange={(val) => handleChange("name", val)}
          />
          <FormField
            label="Email Address"
            type="email"
            value={settings.email}
            onChange={(val) => handleChange("email", val)}
          />
          <FormField
            label="Company"
            value={settings.company}
            onChange={(val) => handleChange("company", val)}
          />
        </div>
      </SettingsSection>

      <SettingsSection title="Appearance" description="Customize the look of your dashboard">
        <ToggleSetting
          label="Dark Mode"
          description="Switch between light and dark theme"
          checked={isDark}
          onChange={toggleTheme}
        />
      </SettingsSection>

      <SettingsSection title="Notifications" description="Control how you receive alerts">
        <div className="space-y-3">
          <ToggleSetting
            label="Push Notifications"
            description="Receive in-app notifications for important events"
            checked={settings.notifications}
            onChange={(val) => handleChange("notifications", val)}
          />
          <ToggleSetting
            label="Email Alerts"
            description="Get email alerts for system events"
            checked={settings.emailAlerts}
            onChange={(val) => handleChange("emailAlerts", val)}
          />
        </div>
      </SettingsSection>

      <SettingsSection title="AI Configuration" description="Control AI model and usage settings">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              Default AI Model
            </label>
            <select
              value={settings.defaultModel}
              onChange={(e) => handleChange("defaultModel", e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-[#E5E7EB] dark:border-[#27272A] bg-white dark:bg-zinc-800 text-sm text-[#111827] dark:text-[#F4F4F5] outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            >
              {["GPT-4", "Claude", "Gemini", "Llama", "Mistral"].map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
          </div>

          <FormField
            label="Token Warning Threshold (%)"
            type="number"
            value={settings.tokenWarningThreshold}
            onChange={(val) => handleChange("tokenWarningThreshold", val)}
          />

          <FormField
            label="Data Refresh Rate (seconds)"
            type="number"
            value={settings.dataRefreshRate}
            onChange={(val) => handleChange("dataRefreshRate", val)}
          />
        </div>
      </SettingsSection>

      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-150"
        >
          <Save size={16} />
          Save Changes
        </button>

        {isSaved && (
          <div className="flex items-center gap-1.5 text-sm text-green-600 dark:text-green-400">
            <Check size={16} />
            <span>Saved successfully!</span>
          </div>
        )}
      </div>
    </div>
  );
};

const SettingsSection = ({ title, description, children }) => (
  <div className="bg-white dark:bg-[#18181B] border border-[#E5E7EB] dark:border-[#27272A] rounded-xl p-5">
    <div className="mb-4 pb-3 border-b border-[#E5E7EB] dark:border-[#27272A]">
      <h2 className="text-sm font-semibold text-[#111827] dark:text-[#F4F4F5]">{title}</h2>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{description}</p>
    </div>
    {children}
  </div>
);

const FormField = ({ label, type = "text", value, onChange }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
      {label}
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2.5 rounded-lg border border-[#E5E7EB] dark:border-[#27272A] bg-white dark:bg-zinc-800 text-sm text-[#111827] dark:text-[#F4F4F5] outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-shadow"
    />
  </div>
);

const ToggleSetting = ({ label, description, checked, onChange }) => (
  <div className="flex items-center justify-between py-1">
    <div>
      <p className="text-sm font-medium text-[#111827] dark:text-[#F4F4F5]">{label}</p>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{description}</p>
    </div>
    <button
      onClick={() => onChange(!checked)}
      className={`
        relative w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0
        ${checked ? "bg-primary" : "bg-gray-200 dark:bg-zinc-700"}
      `}
      role="switch"
      aria-checked={checked}
    >
      <span
        className={`
          absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow
          transition-transform duration-200
          ${checked ? "translate-x-5" : "translate-x-0"}
        `}
      />
    </button>
  </div>
);

export default Settings;
