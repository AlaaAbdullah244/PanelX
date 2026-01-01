import { useState, useEffect } from "react";
import SideBar from "./SideBar";
import {
  Package,
  DollarSign,
  Users,
  Eye,
  ShoppingCart,
  Star,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  Activity,
  Clock,
  Plus,
} from "lucide-react";

import { Link } from "react-router-dom";

function Home() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalRevenue: 0,
    totalUsers: 0,
    totalOrders: 0,
  });
  const storedProfile = localStorage.getItem("profileData");
  const [profileData, setProfileData] = useState(
    storedProfile ? JSON.parse(storedProfile) : null
  );

  const [recentActivity, setRecentActivity] = useState([]);
  const [topProducts, setTopProducts] = useState([]);

  // Simulate loading stats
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
          totalOrders: 892, // Mock data
        });

        setRecentActivity([
          {
            id: 1,
            action: "New product added",
            item: "Wireless Headphones",
            time: "2 min ago",
            type: "product",
          },
          {
            id: 2,
            action: "Order completed",
            item: "Smart Watch Pro",
            time: "5 min ago",
            type: "order",
          },
          {
            id: 3,
            action: "User registered",
            item: "john.doe@email.com",
            time: "10 min ago",
            type: "user",
          },
          {
            id: 4,
            action: "Product updated",
            item: "Gaming Laptop",
            time: "15 min ago",
            type: "product",
          },
          {
            id: 5,
            action: "Payment received",
            item: "$234.99",
            time: "20 min ago",
            type: "payment",
          },
        ]);

        setTopProducts([
          {
            id: 1,
            name: "Wireless Headphones",
            sales: 234,
            revenue: 11700,
            growth: 12.5,
          },
          {
            id: 2,
            name: "Smart Watch Pro",
            sales: 189,
            revenue: 37800,
            growth: -2.1,
          },
          {
            id: 3,
            name: "Gaming Laptop",
            sales: 67,
            revenue: 67000,
            growth: 8.3,
          },
          {
            id: 4,
            name: "Bluetooth Speaker",
            sales: 156,
            revenue: 7800,
            growth: 15.7,
          },
        ]);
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

  const ActivityItem = ({ activity }) => {
    const getActivityColor = (type) => {
      switch (type) {
        case "product":
          return "from-purple-500 to-pink-500";
        case "order":
          return "from-green-500 to-emerald-500";
        case "user":
          return "from-blue-500 to-cyan-500";
        case "payment":
          return "from-yellow-500 to-orange-500";
        default:
          return "from-gray-500 to-gray-600";
      }
    };

    const getActivityIcon = (type) => {
      switch (type) {
        case "product":
          return Package;
        case "order":
          return ShoppingCart;
        case "user":
          return Users;
        case "payment":
          return DollarSign;
        default:
          return Activity;
      }
    };

    const Icon = getActivityIcon(activity.type);

    return (
      <div className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-all duration-200 group">
        <div
          className={`w-10 h-10 rounded-xl bg-gradient-to-r ${getActivityColor(
            activity.type
          )} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200`}
        >
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-medium truncate">{activity.action}</p>
          <p className="text-white/60 text-sm truncate">{activity.item}</p>
        </div>
        <div className="flex items-center gap-1 text-white/40 text-xs">
          <Clock className="w-3 h-3" />
          {activity.time}
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Sidebar */}
      <SideBar profileData={profileData} />
      {/* Main Content */}
      <div className="flex-1 lg:ml-72">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-2">
                  Dashboard Overview
                </h1>
                <p className="text-white/70 text-lg">
                  Welcome back! Here's what's happening with your business.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-xl rounded-2xl px-4 py-2 border border-white/20">
                  <Calendar className="w-5 h-5 text-white/60" />
                  <span className="text-white/80 font-medium">
                    Today, Aug 23
                  </span>
                </div>
                <Link
                  to="/products/add"
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  <Plus className="w-5 h-5" />
                  Add Product
                </Link>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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
            <StatCard
              title="Total Orders"
              value={stats.totalOrders}
              icon={ShoppingCart}
              trend="down"
              trendValue="2.1"
              color="from-orange-500 to-yellow-500"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Activity */}
            <div className="lg:col-span-2">
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                    <Activity className="w-6 h-6 text-purple-400" />
                    Recent Activity
                  </h3>
                  <Link
                    to="/activity"
                    className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors duration-200"
                  >
                    View All
                  </Link>
                </div>
                <div className="space-y-2">
                  {recentActivity.map((activity) => (
                    <ActivityItem key={activity.id} activity={activity} />
                  ))}
                </div>
              </div>
            </div>

            {/* Top Products */}
            <div>
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                    <Star className="w-6 h-6 text-yellow-400" />
                    Top Products
                  </h3>
                  <Link
                    to="/products"
                    className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors duration-200"
                  >
                    View All
                  </Link>
                </div>
                <div className="space-y-4">
                  {topProducts.map((product, index) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-all duration-200 group"
                    >
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                          index === 0
                            ? "bg-yellow-500 text-white"
                            : index === 1
                            ? "bg-gray-400 text-white"
                            : index === 2
                            ? "bg-orange-500 text-white"
                            : "bg-white/20 text-white/70"
                        }`}
                      >
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium truncate">
                          {product.name}
                        </p>
                        <p className="text-white/60 text-sm">
                          {product.sales} sales • $
                          {product.revenue.toLocaleString()}
                        </p>
                      </div>
                      <div
                        className={`flex items-center gap-1 text-xs font-medium ${
                          product.growth > 0 ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {product.growth > 0 ? (
                          <ArrowUpRight className="w-3 h-3" />
                        ) : (
                          <ArrowDownRight className="w-3 h-3" />
                        )}
                        {Math.abs(product.growth)}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <BarChart3 className="w-6 h-6 text-blue-400" />
              Quick Actions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  title: "Add Product",
                  icon: Package,
                  color: "from-purple-500 to-pink-500",
                  path: "/products/add",
                },
                {
                  title: "View Products",
                  icon: Eye,
                  color: "from-blue-500 to-cyan-500",
                  path: "/products",
                },
                {
                  title: "Analytics",
                  icon: BarChart3,
                  color: "from-green-500 to-emerald-500",
                  path: "/analytics",
                },
                {
                  title: "Settings",
                  icon: Users,
                  color: "from-orange-500 to-yellow-500",
                  path: "/settings",
                },
              ].map((action, index) => (
                <Link
                  key={index}
                  to={action.path}
                  className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl hover:bg-white/15 hover:scale-105 transform transition-all duration-200 group"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${action.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200`}
                  >
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-white font-semibold group-hover:text-purple-200 transition-colors">
                    {action.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
