import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  CalendarPlus,
  ClipboardList,
  LogOut,
  Monitor,
  User,
  ChevronRight,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'book', label: 'Book a Seat', icon: CalendarPlus },
  { id: 'my-bookings', label: 'My Bookings', icon: ClipboardList },
];

const Sidebar = () => {
  const { user, activeView, setActiveView, logout } = useApp();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 flex flex-col z-40">
      {/* Logo */}
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
            <Monitor className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-slate-800 text-sm">SeatBook</h2>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">Dashboard</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="px-4 py-4 border-b border-slate-100">
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg bg-slate-50">
          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-primary-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-700 truncate">{user?.name}</p>
            <p className="text-[11px] text-slate-400">
              {user?.squad} · Batch {user?.batch}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="px-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Navigation
        </p>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group ${
                isActive
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] ${
                  isActive ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-500'
                }`}
              />
              <span className="flex-1 text-left">{item.label}</span>
              {isActive && <ChevronRight className="w-4 h-4 text-primary-400" />}
            </button>
          );
        })}
      </nav>

      {/* Batch Schedule Quick Info */}
      <div className="px-4 py-3 border-t border-slate-100">
        <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-3">
          <p className="text-[10px] font-semibold text-primary-600 uppercase tracking-wider mb-1.5">
            Your Batch {user?.batch} Schedule
          </p>
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-500">Week 1:</span>
              <span className="text-[11px] font-medium text-slate-700">
                {user?.batch === 1 ? 'Mon, Tue, Wed' : 'Thu, Fri'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-500">Week 2:</span>
              <span className="text-[11px] font-medium text-slate-700">
                {user?.batch === 1 ? 'Thu, Fri' : 'Mon, Tue, Wed'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Logout */}
      <div className="p-4 border-t border-slate-100">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all duration-150"
        >
          <LogOut className="w-[18px] h-[18px]" />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
