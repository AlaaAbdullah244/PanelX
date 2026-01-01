import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Database,
  Smartphone,
  Mail,
  Lock,
  Eye,
  Monitor,
  Wifi,
  HardDrive,
  Battery,
  Bluetooth,
  Camera,
  Mic,
  Download,
  Trash2,
  LogOut,
  ChevronRight,
} from "lucide-react";

function Settings() {
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem("darkMode");
    return stored === null ? true : JSON.parse(stored);
  });

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);
  const [notifications, setNotifications] = useState(() => {
    const stored = localStorage.getItem("notifications");
    return stored === null ? true : JSON.parse(stored);
  });

  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(notifications));
  }, [notifications]);
  const [emailUpdates, setEmailUpdates] = useState(() => {
    const stored = localStorage.getItem("emailUpdates");
    return stored === null ? false : JSON.parse(stored);
  });

  useEffect(() => {
    localStorage.setItem("emailUpdates", JSON.stringify(emailUpdates));
  }, [emailUpdates]);
  const [soundEffects, setSoundEffects] = useState(() => {
    const stored = localStorage.getItem("soundEffects");
    return stored === null ? true : JSON.parse(stored);
  });

  useEffect(() => {
    localStorage.setItem("soundEffects", JSON.stringify(soundEffects));
  }, [soundEffects]);
  const [autoSync, setAutoSync] = useState(() => {
    const stored = localStorage.getItem("autoSync");
    return stored === null ? true : JSON.parse(stored);
  });

  useEffect(() => {
    localStorage.setItem("autoSync", JSON.stringify(autoSync));
  }, [autoSync]);
  const [locationServices, setLocationServices] = useState(() => {
    const stored = localStorage.getItem("locationServices");
    return stored === null ? false : JSON.parse(stored);
  });

  useEffect(() => {
    localStorage.setItem("locationServices", JSON.stringify(locationServices));
  }, [locationServices]);

  const ToggleSwitch = ({ enabled, onToggle, label, description }) => (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-200">
      <div className="flex-1">
        <p className="text-white font-medium mb-1">{label}</p>
        <p className="text-white/60 text-sm">{description}</p>
      </div>
      <button
        onClick={onToggle}
        className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
          enabled
            ? "bg-gradient-to-r from-purple-500 to-pink-500"
            : "bg-white/20"
        }`}
      >
        <div
          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-lg transition-transform duration-300 ${
            enabled ? "translate-x-6" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );

  const SettingsCard = ({
    icon: Icon,
    title,
    description,
    children,
    color = "from-purple-500 to-pink-500",
  }) => (
    <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 transform transition-all duration-300 hover:bg-white/15">
      <div className="flex items-center gap-4 mb-6">
        <div
          className={`w-12 h-12 bg-gradient-to-r ${color} rounded-2xl flex items-center justify-center shadow-lg`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
          <p className="text-white/60 text-sm">{description}</p>
        </div>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );

  const SettingsItem = ({
    icon: Icon,
    label,
    value,
    onClick,
    showChevron = true,
  }) => (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-200 text-left"
    >
      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white font-medium">{label}</p>
        {value && <p className="text-white/60 text-sm truncate">{value}</p>}
      </div>
      {showChevron && <ChevronRight className="w-5 h-5 text-white/40" />}
    </button>
  );

  const StatCard = ({ icon: Icon, label, value, color, description }) => (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
      <div className="flex items-center gap-4 mb-3">
        <div
          className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${color} flex items-center justify-center shadow-lg`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="text-2xl font-bold text-white">{value}</p>
          <p className="text-white/60 text-sm">{label}</p>
        </div>
      </div>
      <p className="text-white/50 text-xs">{description}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 lg:p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse delay-500"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-8 flex-wrap">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center justify-center w-12 h-12 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-white/70 hover:text-white transition-all duration-200 backdrop-blur-sm group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-2">
            Settings
          </h1>
          <p className="text-white/70 text-lg">
            Manage your account settings and preferences
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            icon={HardDrive}
            label="Storage Used"
            value="2.4 GB"
            color="from-green-500 to-emerald-500"
            description="68% of 3.5 GB available"
          />
          <StatCard
            icon={Wifi}
            label="Data Usage"
            value="156 MB"
            color="from-blue-500 to-cyan-500"
            description="This month"
          />
          <StatCard
            icon={Battery}
            label="Battery Health"
            value="94%"
            color="from-yellow-500 to-orange-500"
            description="Excellent condition"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Account & Profile */}
          <SettingsCard
            icon={User}
            title="Account & Profile"
            description="Manage your personal information"
            color="from-purple-500 to-pink-500"
          >
            <SettingsItem
              icon={User}
              label="Profile Information"
              value="Update your personal details"
              onClick={() => navigate("/profile")}
            />
            <SettingsItem
              icon={Mail}
              label="Email Settings"
              value="john.doe@example.com"
            />
            <SettingsItem
              icon={Lock}
              label="Change Password"
              value="••••••••"
              onClick={() => navigate("/profile")}
            />
            <SettingsItem
              icon={Shield}
              label="Two-Factor Authentication"
              value="Enabled"
            />
          </SettingsCard>

          {/* Notifications */}
          <SettingsCard
            icon={Bell}
            title="Notifications"
            description="Control what notifications you receive"
            color="from-blue-500 to-cyan-500"
          >
            <ToggleSwitch
              enabled={notifications}
              onToggle={() => setNotifications(!notifications)}
              label="Push Notifications"
              description="Receive notifications on your device"
            />
            <ToggleSwitch
              enabled={emailUpdates}
              onToggle={() => setEmailUpdates(!emailUpdates)}
              label="Email Updates"
              description="Get updates via email"
            />
            <ToggleSwitch
              enabled={soundEffects}
              onToggle={() => setSoundEffects(!soundEffects)}
              label="Sound Effects"
              description="Play sounds for notifications"
            />
          </SettingsCard>

          {/* Appearance & Theme */}
          <SettingsCard
            icon={Palette}
            title="Appearance & Theme"
            description="Customize your visual experience"
            color="from-indigo-500 to-purple-500"
          >
            <ToggleSwitch
              enabled={darkMode}
              onToggle={() => setDarkMode(!darkMode)}
              label="Dark Mode"
              description="Use dark theme across the app"
            />
            <SettingsItem
              icon={Monitor}
              label="Display Settings"
              value="Adjust brightness and contrast"
              onClick={() => alert("Feature not yet implemented.")}
            />
            <SettingsItem
              icon={Palette}
              label="Theme Colors"
              value="Customize accent colors"
              onClick={() => alert("Feature not yet implemented.")}
            />
            <SettingsItem
              icon={Eye}
              label="Accessibility"
              value="Font size, contrast settings"
              onClick={() => alert("Feature not yet implemented.")}
            />
          </SettingsCard>

          {/* Privacy & Security */}
          <SettingsCard
            icon={Shield}
            title="Privacy & Security"
            description="Control your privacy settings"
            color="from-red-500 to-pink-500"
          >
            <ToggleSwitch
              enabled={locationServices}
              onToggle={() => setLocationServices(!locationServices)}
              label="Location Services"
              description="Allow apps to access your location"
            />
            <SettingsItem
              icon={Camera}
              label="Camera Permissions"
              value="Manage app access to camera"
              onClick={() => alert("Feature not yet implemented.")}
            />
            <SettingsItem
              icon={Mic}
              label="Microphone Permissions"
              value="Control microphone access"
              onClick={() => alert("Feature not yet implemented.")}
            />
            <SettingsItem
              icon={Database}
              label="Data & Privacy"
              value="Manage your data preferences"
              onClick={() => alert("Feature not yet implemented.")}
            />
          </SettingsCard>

          {/* System & Device */}
          <SettingsCard
            icon={Smartphone}
            title="System & Device"
            description="Device and system preferences"
            color="from-green-500 to-emerald-500"
          >
            <ToggleSwitch
              enabled={autoSync}
              onToggle={() => setAutoSync(!autoSync)}
              label="Auto Sync"
              description="Automatically sync your data"
            />
            <SettingsItem
              icon={Download}
              label="Software Updates"
              value="Check for updates"
              onClick={() => alert("Feature not yet implemented.")}
            />
            <SettingsItem
              icon={HardDrive}
              label="Storage Management"
              value="2.4 GB used of 3.5 GB"
              onClick={() => alert("Feature not yet implemented.")}
            />
            <SettingsItem
              icon={Bluetooth}
              label="Connected Devices"
              value="Manage Bluetooth and USB devices"
              onClick={() => alert("Feature not yet implemented.")}
            />
          </SettingsCard>

          {/* Language & Region */}
          <SettingsCard
            icon={Globe}
            title="Language & Region"
            description="Localization preferences"
            color="from-yellow-500 to-orange-500"
          >
            <SettingsItem icon={Globe} label="Language" value="English (US)" onClick={() => alert("Feature not yet implemented.")} />
            <SettingsItem icon={Globe} label="Region" value="United States" onClick={() => alert("Feature not yet implemented.")} />
            <SettingsItem
              icon={Globe}
              label="Time Zone"
              value="Eastern Time (ET)"
              onClick={() => alert("Feature not yet implemented.")}
            />
            <SettingsItem
              icon={Globe}
              label="Date & Time Format"
              value="12-hour format"
              onClick={() => alert("Feature not yet implemented.")}
            />
          </SettingsCard>
        </div>

        {/* Danger Zone */}
        <div className="mt-8">
          <div className="backdrop-blur-xl bg-red-500/10 border border-red-500/20 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-red-400 mb-6 flex items-center gap-3">
              <Trash2 className="w-6 h-6" />
              Danger Zone
            </h3>
            <p className="text-white/70 mb-6">
              These actions are irreversible. Please proceed with caution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => alert("Feature not yet implemented.")}
                className="flex items-center justify-center gap-2 py-3 px-6 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-2xl transition-all duration-200"
              >
                <Trash2 className="w-5 h-5" />
                Delete Account
              </button>
              <button
                onClick={() => {
                  localStorage.clear();
                  navigate("/login");
                }}
                className="flex items-center justify-center gap-2 py-3 px-6 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-2xl transition-all duration-200"
              >
                <LogOut className="w-5 h-5" />
                Sign Out of All Devices
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
