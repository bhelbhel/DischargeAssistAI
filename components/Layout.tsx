import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ClipboardList, 
  Upload, 
  Flag, 
  ShieldCheck, 
  BarChart2, 
  Settings, 
  Moon, 
  Sun, 
  LogOut,
  Activity,
  Menu,
  X
} from 'lucide-react';

const SidebarItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
          isActive
            ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
            : 'text-slate-500 hover:bg-primary-50 dark:text-slate-400 dark:hover:bg-slate-800'
        }`
      }
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </NavLink>
  );
};

export default function Layout() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark">
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-30
          w-72 bg-white dark:bg-surface-dark border-r border-slate-100 dark:border-slate-800
          flex flex-col transition-transform duration-300 ease-in-out
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="bg-primary-500 p-2 rounded-lg shadow-lg shadow-primary-500/30">
            <Activity className="text-white h-6 w-6" />
          </div>
          <span className="text-2xl font-display font-bold text-slate-800 dark:text-white tracking-tight">
            DischargeAssist
          </span>
        </div>

        <nav className="flex-1 px-4 space-y-8 overflow-y-auto">
          <div>
            <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Main
            </p>
            <div className="space-y-1">
              <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" />
              <SidebarItem to="/tracker" icon={ClipboardList} label="Tracker" />
              <SidebarItem to="/upload" icon={Upload} label="Upload Docs" />
            </div>
          </div>

          <div>
            <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Workflow
            </p>
            <div className="space-y-1">
              <SidebarItem to="/flags" icon={Flag} label="Smart Flags" />
              <SidebarItem to="/insurance" icon={ShieldCheck} label="Insurance" />
            </div>
          </div>

          <div>
            <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Management
            </p>
            <div className="space-y-1">
              <SidebarItem to="/analytics" icon={BarChart2} label="Analytics" />
              <SidebarItem to="/admin" icon={Settings} label="Admin" />
            </div>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors mb-4"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            <span className="font-medium">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          <div className="bg-primary-50 dark:bg-slate-800/50 rounded-xl p-3 flex items-center gap-3 border border-primary-100 dark:border-slate-700">
            <img
              src="https://picsum.photos/id/64/100/100"
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover border-2 border-white dark:border-slate-600 shadow-sm"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">Sarah Johnson</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Head Nurse • ICU</p>
            </div>
            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Mobile Header */}
        <div className="lg:hidden h-16 bg-white dark:bg-surface-dark border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-4 z-10">
           <div className="flex items-center gap-2">
            <div className="bg-primary-500 p-1.5 rounded-md">
              <Activity className="text-white h-5 w-5" />
            </div>
            <span className="font-display font-bold text-slate-800 dark:text-white">DischargeAssist</span>
           </div>
           <button 
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 text-slate-600 dark:text-slate-300"
           >
             <Menu />
           </button>
        </div>

        <div className="flex-1 overflow-auto p-4 md:p-8 scroll-smooth">
          <Outlet />
        </div>
      </main>
    </div>
  );
}