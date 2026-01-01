// components/Layout.jsx
import SideBar from "./SideBar";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <SideBar className="hidden md:flex" /> {/* hidden on mobile */}
      {/* Main content */}
      <main className="flex-1 p-4 md:p-8 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative">
        {children}
      </main>
    </div>
  );
}
