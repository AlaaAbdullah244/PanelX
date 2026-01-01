import { useState, useEffect } from "react";
import SideBar from "./SideBar";
import {
  Package,
  DollarSign,
  Users,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

function Analytics() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalRevenue: 0,
    totalUsers: 0,
  });
  const storedProfile = localStorage.getItem("profileData");
  const [profileData, setProfileData] = useState(
    storedProfile ? JSON.parse(storedProfile) : null
  );

  useEffect(() => {
    fetch("/db.json")
      .then((response) => response.json())
      .then((data) => {
        const totalProducts = data.products.length;
        const totalRevenue = data.products.reduce(
          (acc, product) => acc + parseFloat(product.price || 0),
          0
        );
        const totalUsers = data.users.length;

        setStats({
          totalProducts,
          totalRevenue,
          totalUsers,
        });
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  const StatCard = ({
    title,
    value,
    icon: Icon,
    trend,
    trendValue,
    color,
    prefix = "",
    suffix = "",
  }) => (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 transform transition-all duration-300 hover:scale-105 hover:bg-white/15 group">
      <div className="flex items-center justify-between mb-4">
        <div
          className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
        {trend && (
          <div
            className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
              trend === "up"
                ? "bg-green-500/20 text-green-400"
                : "bg-red-500/20 text-red-400"
            }`}
          >
            {trend === "up" ? (
              <ArrowUpRight className="w-3 h-3" />
            ) : (
              <ArrowDownRight className="w-3 h-3" />
            )}
            {trendValue}%
          </div>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-white/60 text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold text-white group-hover:text-purple-200 transition-colors">
          {prefix}
          {typeof value === "number" ? value.toLocaleString() : value}
          {suffix}
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <SideBar profileData={profileData} />
      <div className="flex-1 lg:ml-72">
        <div className="relative z-10 p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-2">
              Analytics Overview
            </h1>
            <p className="text-white/70 text-lg">
              Here you can find insights and analytics data.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <StatCard
              title="Total Products"
              value={stats.totalProducts}
              icon={Package}
              trend="up"
              trendValue="12.5"
              color="from-purple-500 to-pink-500"
            />
            <StatCard
              title="Total Revenue"
              value={stats.totalRevenue}
              icon={DollarSign}
              trend="up"
              trendValue="8.2"
              color="from-green-500 to-emerald-500"
              prefix="$"
            />
            <StatCard
              title="Total Users"
              value={stats.totalUsers}
              icon={Users}
              trend="up"
              trendValue="15.7"
              color="from-blue-500 to-cyan-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
