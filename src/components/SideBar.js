import { useState, useEffect } from "react";
import {
  User,
  Package,
  LogOut,
  Menu,
  X,
  Home,
  Settings,
  Bell,
  ChevronRight,
  BarChart3,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

function SideBar({ profileData }) {
  const [isOpen, setIsOpen] = useState(true); // true = open, false = collapsed
  const location = useLocation();

  const [activeItem, setActiveItem] = useState(location.pathname); // استخدام المسار الحالي

  const menuItems = [
    {
      id: "profile",
      label: "Profile",
      icon: User,
      path: "/profile",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "products",
      label: "Products",
      icon: Package,
      path: "/products",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "dashboard",
      label: "Dashboard",
      icon: Home,
      path: "/",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      path: "/settings",
      color: "from-orange-500 to-yellow-500",
    },
    {
      id: "notifications",
      label: "Notifications",
      icon: Bell,
      path: "/notifications",
      color: "from-indigo-500 to-purple-500",
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: BarChart3,
      path: "/analytics",
      color: "from-red-500 to-yellow-500",
    },
  ];
  useEffect(() => {
    setActiveItem(location.pathname);
  }, [location.pathname]);

  const handleItemClick = (path) => {
    setActiveItem(path);
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full z-50 transition-all duration-300 ${
          isOpen
            ? "translate-x-0 w-80 lg:w-72"
            : "-translate-x-full lg:translate-x-0 lg:w-20"
        }`}
      >
        {/* Background with glassmorphism */}
        <div className="relative h-full bg-gradient-to-br from-slate-900/95 via-purple-900/95 to-slate-900/95 backdrop-blur-xl border-r border-white/10 shadow-2xl">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
          </div>

          <div className="relative z-10 h-full flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              {isOpen && (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                      Dashboard
                    </h2>
                    <p className="text-white/60 text-xs">Admin Panel</p>
                  </div>
                </div>
              )}

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all duration-200 backdrop-blur-sm"
              >
                {isOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* User Profile Section */}
            {isOpen && (
              <div className="p-6 border-b border-white/10">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-900"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">
                      {profileData?.name || "No Name"}
                    </h3>

                    <p className="text-white/60 text-sm">{profileData?.role}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Menu */}
            <nav className="flex-1 p-4 space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeItem === item.path; // استخدمي path بدل id

                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    onClick={() => handleItemClick(item.path)}
                    className={`relative group flex items-center gap-4 p-3 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                      isActive
                        ? "bg-white/20 shadow-lg backdrop-blur-sm"
                        : "hover:bg-white/10 backdrop-blur-sm"
                    } ${!isOpen ? "justify-center" : ""}`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? `bg-gradient-to-r ${item.color} shadow-lg`
                          : "bg-white/10 group-hover:bg-white/20"
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 transition-colors duration-300 ${
                          isActive
                            ? "text-white"
                            : "text-white/70 group-hover:text-white"
                        }`}
                      />
                    </div>

                    {isOpen && (
                      <>
                        <span
                          className={`font-medium transition-colors duration-300 ${
                            isActive
                              ? "text-white"
                              : "text-white/80 group-hover:text-white"
                          }`}
                        >
                          {item.label}
                        </span>
                        <ChevronRight
                          className={`w-4 h-4 ml-auto transition-all duration-300 ${
                            isActive
                              ? "text-white opacity-100 translate-x-1"
                              : "text-white/40 opacity-0 group-hover:opacity-100 group-hover:translate-x-1"
                          }`}
                        />
                      </>
                    )}

                    {!isOpen && (
                      <div className="absolute left-full ml-2 px-3 py-2 bg-slate-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-50">
                        {item.label}
                      </div>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Logout Section */}
            <div className="p-4 border-t border-white/10">
              <button
                onClick={() => {
                  localStorage.removeItem("profileData");
                  window.location.href = "/login";
                }}
                className={`relative group flex items-center gap-4 p-3 rounded-2xl transition-all duration-300 hover:bg-red-500/20 hover:scale-105 w-full ${
                  !isOpen ? "justify-center" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-red-500/20 group-hover:bg-red-500/30 flex items-center justify-center transition-all duration-300">
                  <LogOut className="w-5 h-5 text-red-400 group-hover:text-red-300 transition-colors duration-300" />
                </div>

                {isOpen && (
                  <span className="font-medium text-red-400 group-hover:text-red-300 transition-colors duration-300">
                    Logout
                  </span>
                )}

                {/* Tooltip for collapsed state */}
                {!isOpen && (
                  <div className="absolute left-full ml-2 px-3 py-2 bg-slate-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-50">
                    Logout
                  </div>
                )}
              </button>
            </div>

            {/* Footer */}
            {isOpen && (
              <div className="p-4 text-center">
                <p className="text-white/40 text-xs">© 2025 Dashboard v2.0</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Toggle Button for Mobile */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl shadow-lg transition-all duration-200"
      >
        <Menu className="w-6 h-6" />
      </button>
    </>
  );
}

export default SideBar;
