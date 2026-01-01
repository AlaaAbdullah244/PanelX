import { useState, useMemo, useEffect } from "react";
import {
  Bell,
  Mail,
  MessageSquare,
  CheckCircle,
  Info,
  Settings,
  Filter,
  Clock,
  User,
  Shield,
  Activity,
  Trash2,
  Eye,
  EyeOff,
} from "lucide-react";
import SideBar from "./SideBar";

/* -------------------- Reusable Components -------------------- */
const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 transform transition-all duration-300 hover:scale-105 hover:bg-white/15">
    <div className="flex items-center gap-4">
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
  </div>
);

const FilterButton = ({ value, label, count, current, setFilter }) => (
  <button
    onClick={() => setFilter(value)}
    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
      current === value
        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
        : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
    }`}
  >
    {label} {count !== undefined && <span className="ml-1">({count})</span>}
  </button>
);

const NotificationItem = ({ notification, onToggleRead, onDelete }) => {
  const {
    title,
    message,
    time,
    read,
    icon: Icon,
    color,
    bgColor,
    borderColor,
  } = notification;

  return (
    <div
      className={`backdrop-blur-xl ${bgColor} border ${borderColor} rounded-2xl p-6 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg ${
        !read ? "ring-2 ring-white/10" : ""
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-12 h-12 bg-gradient-to-r ${color} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <h3
              className={`font-bold ${
                !read ? "text-white" : "text-white/80"
              } truncate pr-2`}
            >
              {title}
            </h3>
            <div className="flex items-center gap-2 flex-shrink-0">
              {!read && (
                <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
              )}
              <button
                onClick={onToggleRead}
                className="p-1 text-white/60 hover:text-white transition-colors"
                aria-label={read ? "Mark as unread" : "Mark as read"}
              >
                {read ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
              <button
                onClick={onDelete}
                className="p-1 text-white/60 hover:text-red-400 transition-colors"
                aria-label="Delete notification"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p
            className={`${
              !read ? "text-white/80" : "text-white/60"
            } text-sm leading-relaxed mb-3`}
          >
            {message}
          </p>

          <div className="flex items-center justify-between">
            <span className="text-white/50 text-xs flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {time}
            </span>
            {!read && (
              <span className="px-2 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 rounded-full text-xs font-medium">
                New
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const EmptyState = ({ filter }) => (
  <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-12 text-center">
    <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 opacity-50">
      <Bell className="w-10 h-10 text-white" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-2">No notifications</h3>
    <p className="text-white/60">
      {filter === "unread" && "All caught up! No unread notifications."}
      {filter === "read" && "No read notifications found."}
      {filter === "all" &&
        "You're all caught up! Check back later for updates."}
    </p>
  </div>
);

/* -------------------- Main Component -------------------- */
function Notifications() {
  const [filter, setFilter] = useState("all");
  const storedProfile = localStorage.getItem("profileData");
  const [profileData, setProfileData] = useState(
    storedProfile ? JSON.parse(storedProfile) : null
  );
  const [notifications, setNotifications] = useState([]);

  const getNotificationStyle = (type) => {
    switch (type) {
      case "security":
        return {
          icon: Shield,
          color: "from-red-500 to-pink-500",
          bgColor: "bg-red-500/10",
          borderColor: "border-red-500/20",
        };
      case "message":
        return {
          icon: MessageSquare,
          color: "from-blue-500 to-cyan-500",
          bgColor: "bg-blue-500/10",
          borderColor: "border-blue-500/20",
        };
      case "success":
        return {
          icon: CheckCircle,
          color: "from-green-500 to-emerald-500",
          bgColor: "bg-green-500/10",
          borderColor: "border-green-500/20",
        };
      case "activity":
        return {
          icon: Activity,
          color: "from-purple-500 to-pink-500",
          bgColor: "bg-purple-500/10",
          borderColor: "border-purple-500/20",
        };
      case "info":
        return {
          icon: Info,
          color: "from-yellow-500 to-orange-500",
          bgColor: "bg-yellow-500/10",
          borderColor: "border-yellow-500/20",
        };
      default:
        return {
          icon: Bell,
          color: "from-gray-500 to-gray-600",
          bgColor: "bg-gray-500/10",
          borderColor: "border-gray-500/20",
        };
    }
  };

  useEffect(() => {
    fetch("/DB/db.json")
      .then((response) => response.json())
      .then((data) => {
        const formattedNotifications = data.notifications.map((n) => ({
          ...n,
          ...getNotificationStyle(n.type),
        }));
        setNotifications(formattedNotifications);
      })
      .catch((error) => console.error("Error fetching notifications:", error));
  }, []);

  /* -------------------- Handlers -------------------- */
  const toggleRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const getFilteredNotifications = () => {
    switch (filter) {
      case "unread":
        return notifications.filter((n) => !n.read);
      case "read":
        return notifications.filter((n) => n.read);
      default:
        return notifications;
    }
  };

  /* -------------------- Derived State -------------------- */
  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const readTodayCount = useMemo(
    () =>
      notifications.filter(
        (n) => n.read && (n.time.includes("hour") || n.time.includes("minutes"))
      ).length,
    [notifications]
  );

  const filteredNotifications = useMemo(
    () => getFilteredNotifications(),
    [notifications, filter]
  );

  /* -------------------- UI -------------------- */
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <SideBar profileData={profileData} />

      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse delay-500"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto p-6 lg:pl-40 w-full">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-2">
            Notifications
          </h1>
          <p className="text-white/70 text-lg">
            Stay up to date with your latest activity and updates
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            icon={Bell}
            label="Total Notifications"
            value={notifications.length}
            color="from-blue-500 to-cyan-500"
          />
          <StatCard
            icon={Mail}
            label="Unread"
            value={unreadCount}
            color="from-red-500 to-pink-500"
          />
          <StatCard
            icon={CheckCircle}
            label="Read Today"
            value={readTodayCount}
            color="from-green-500 to-emerald-500"
          />
        </div>

        {/* Controls */}
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Filter className="w-5 h-5 text-white/70" />
              <span className="text-white/70 font-medium">Filter:</span>
              <div className="flex gap-2">
                <FilterButton
                  value="all"
                  label="All"
                  current={filter}
                  setFilter={setFilter}
                />
                <FilterButton
                  value="unread"
                  label="Unread"
                  count={unreadCount}
                  current={filter}
                  setFilter={setFilter}
                />
                <FilterButton
                  value="read"
                  label="Read"
                  current={filter}
                  setFilter={setFilter}
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={markAllAsRead}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium rounded-xl shadow-lg transition-all duration-200"
              >
                <CheckCircle className="w-4 h-4" />
                Mark All Read
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white/80 hover:text-white font-medium rounded-xl transition-all duration-200">
                <Settings className="w-4 h-4" />
                Settings
              </button>
            </div>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((n) => (
              <NotificationItem
                key={n.id}
                notification={n}
                onToggleRead={() => toggleRead(n.id)}
                onDelete={() => deleteNotification(n.id)}
              />
            ))
          ) : (
            <EmptyState filter={filter} />
          )}
        </div>

        {/* Load More */}
        {filteredNotifications.length > 0 && (
          <div className="mt-8 text-center">
            <button className="px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium rounded-2xl transition-all duration-200 hover:scale-105">
              Load More Notifications
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;
