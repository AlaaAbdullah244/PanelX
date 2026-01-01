import { useState, useEffect } from "react";
import SideBar from "./SideBar";
import {
  User,
  Mail,
  Shield,
  Edit3,
  Save,
  Camera,
  Settings,
  Bell,
  Lock,
  Eye,
  EyeOff,
  Calendar,
  MapPin,
  Phone,
  Briefcase,
  Award,
  Activity,
  Clock,
} from "lucide-react";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [showChangePasswordFields, setShowChangePasswordFields] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const storedProfile = localStorage.getItem("profileData");

  const [showPassword, setShowPassword] = useState(false);
  const [profileData, setProfileData] = useState(
    storedProfile ? JSON.parse(storedProfile) : null
  );

  const [stats, setStats] = useState({
    activeSessions: 0,
    lastLogin: "",
    accountLevel: "",
  });

  useEffect(() => {
    if (profileData) {
      setStats({
        activeSessions: Math.floor(Math.random() * 10) + 1,
        lastLogin: profileData.lastLogin
          ? new Date(profileData.lastLogin).toLocaleString()
          : "N/A",
        accountLevel: profileData.role,
      });
    }
  }, [profileData]);

  const [editData, setEditData] = useState(profileData);

  useEffect(() => {
    localStorage.setItem("profileData", JSON.stringify(profileData));
  }, [profileData]);

  const handleSave = () => {
    setProfileData(editData);
    localStorage.setItem("profileData", JSON.stringify(editData));
    setIsEditing(false);
  };

  const handleChangePassword = () => {
    if (newPassword !== confirmNewPassword) {
      alert("New password and confirmation do not match.");
      return;
    }
    if (!newPassword) {
      alert("Password cannot be empty.");
      return;
    }

    const updatedProfile = { ...profileData, password: newPassword };
    setProfileData(updatedProfile);
    localStorage.setItem("profileData", JSON.stringify(updatedProfile));
    setShowChangePasswordFields(false);
    setNewPassword("");
    setConfirmNewPassword("");
    alert("Password updated successfully!");
  };

  const handleCancel = () => {
    setEditData(profileData);
    setIsEditing(false);
  };

  const ProfileField = ({ icon: Icon, label, field, editable }) => (
    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-200">
      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white/70 text-sm font-medium mb-1">{label}</p>
        {isEditing && editable ? (
          <input
            type="text"
            value={editData[field] || ""}
            onChange={(e) =>
              setEditData({ ...editData, [field]: e.target.value })
            }
            className="w-full bg-transparent text-white font-medium border-b border-purple-400 pb-1 focus:outline-none"
          />
        ) : (
          <p className="text-white font-medium truncate">{editData[field]}</p>
        )}
      </div>
    </div>
  );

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

  if (!profileData) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <SideBar profileData={profileData} />

      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-72">
        <div className="relative z-10 p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-2">
              Profile Settings
            </h1>
            <p className="text-white/70 text-lg">
              Manage your account information and preferences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 text-center">
                {/* Profile Image */}
                <div className="relative mb-6">
                  <div className="w-32 h-32 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto shadow-2xl">
                    <User className="w-16 h-16 text-white" />
                  </div>
                  <button className="absolute bottom-2 right-1/2 translate-x-12 w-10 h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 text-white hover:text-purple-200 transition-all duration-200">
                    <Camera className="w-5 h-5" />
                  </button>
                </div>

                <h2 className="text-2xl font-bold text-white mb-2">
                  {profileData.name}
                </h2>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Shield className="w-4 h-4 text-purple-400" />
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium">
                    {profileData.role}
                  </span>
                </div>
                <p className="text-white/60 text-sm mb-6">
                  {profileData.email}
                </p>

                {/* Action Buttons */}
                <div className="space-y-3">
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                    >
                      <Edit3 className="w-5 h-5" />
                      Edit Profile
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={handleSave}
                        className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-2xl transition-all duration-200"
                      >
                        <Save className="w-4 h-4" />
                        Save
                      </button>
                      <button
                        onClick={handleCancel}
                        className="flex-1 py-3 px-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-2xl transition-all duration-200"
                      >
                        Cancel
                      </button>
                    </div>
                  )}

                  <button className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white/80 hover:text-white font-semibold rounded-2xl transition-all duration-200">
                    <Settings className="w-5 h-5" />
                    Account Settings
                  </button>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <StatCard
                  icon={Activity}
                  label="Active Sessions"
                  value={stats.activeSessions}
                  color="from-green-500 to-emerald-500"
                />
                <StatCard
                  icon={Clock}
                  label="Last Login"
                  value={stats.lastLogin}
                  color="from-blue-500 to-cyan-500"
                />
                <StatCard
                  icon={Award}
                  label="Account Level"
                  value={stats.accountLevel}
                  color="from-yellow-500 to-orange-500"
                />
              </div>
            </div>

            {/* Profile Information */}
            <div className="lg:col-span-2 space-y-8">
              {/* Personal Information */}
              <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                    <User className="w-6 h-6 text-purple-400" />
                    Personal Information
                  </h3>
                  {isEditing && (
                    <div className="flex items-center gap-2 text-yellow-400 text-sm">
                      <Edit3 className="w-4 h-4" />
                      Editing Mode
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ProfileField
                    icon={User}
                    label="Full Name"
                    value={profileData.name}
                    field="name"
                    editable
                  />
                  <ProfileField
                    icon={Mail}
                    label="Email Address"
                    value={profileData.email}
                    field="email"
                    editable
                  />
                  <ProfileField
                    icon={Phone}
                    label="Phone Number"
                    value={profileData.phone}
                    field="phone"
                    editable
                  />
                  <ProfileField
                    icon={MapPin}
                    label="Location"
                    value={profileData.location}
                    field="location"
                    editable
                  />
                  <ProfileField
                    icon={Briefcase}
                    label="Department"
                    value={profileData.department}
                    field="department"
                    editable
                  />
                  <ProfileField
                    icon={Calendar}
                    label="Join Date"
                    value={profileData.joinDate}
                    field="joinDate"
                  />
                </div>
              </div>

              {/* Security Settings */}
              <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <Lock className="w-6 h-6 text-red-400" />
                  Security & Privacy
                </h3>

                <div className="space-y-6">
                  {/* Password */}
                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                    <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <Lock className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white/70 text-sm font-medium mb-1">
                        Password
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-medium">
                          {showPassword
                            ? "mySecurePassword123"
                            : "••••••••••••"}
                        </span>
                        <button
                          onClick={() => setShowPassword(!showPassword)}
                          className="p-1 text-white/60 hover:text-white transition-colors"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                    {!showChangePasswordFields ? (
                      <button
                        onClick={() => setShowChangePasswordFields(true)}
                        className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded-lg transition-all duration-200 text-sm font-medium"
                      >
                        Change
                      </button>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          onClick={handleChangePassword}
                          className="px-4 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-300 rounded-lg transition-all duration-200 text-sm font-medium"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setShowChangePasswordFields(false)}
                          className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white/80 rounded-lg transition-all duration-200 text-sm font-medium"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                  {showChangePasswordFields && (
                    <div className="space-y-4 mt-4">
                      <input
                        type="password"
                        placeholder="New Password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-300"
                      />
                      <input
                        type="password"
                        placeholder="Confirm New Password"
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-300"
                      />
                    </div>
                  )}

                  {/* Two Factor Authentication */}
                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white/70 text-sm font-medium mb-1">
                        Two-Factor Authentication
                      </p>
                      <p className="text-white font-medium">Enabled</p>
                    </div>
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-medium">
                      Active
                    </span>
                  </div>

                  {/* Notifications */}
                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                      <Bell className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white/70 text-sm font-medium mb-1">
                        Email Notifications
                      </p>
                      <p className="text-white font-medium">
                        Enabled for important updates
                      </p>
                    </div>
                    <button className="px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-lg transition-all duration-200 text-sm font-medium">
                      Manage
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
