import React from 'react';
import { useApp } from '../../context/AppContext';
import { useSchedule } from '../../hooks/useSchedule';
import { Bell, Calendar, Info } from 'lucide-react';
import { format } from 'date-fns';

const Header = () => {
  const { user, activeView } = useApp();
  const { currentWeekRotation } = useSchedule(user?.batch);

  const titles = {
    dashboard: 'Dashboard',
    book: 'Book a Seat',
    'my-bookings': 'My Bookings',
  };

  const descriptions = {
    dashboard: 'Overview of your seat bookings and availability',
    book: 'Select a date and choose your seat',
    'my-bookings': 'View and manage your reservations',
  };

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="flex items-center justify-between px-8 py-4">
        {/* Left: Page Title */}
        <div>
          <h1 className="text-xl font-bold text-slate-800">{titles[activeView]}</h1>
          <p className="text-sm text-slate-400 mt-0.5">{descriptions[activeView]}</p>
        </div>

        {/* Right: Info & Actions */}
        <div className="flex items-center gap-4">
          {/* Rotation Indicator */}
          <div className="hidden md:flex items-center gap-2 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-lg border border-amber-200">
            <Info className="w-3.5 h-3.5" />
            <span className="text-xs font-medium">
              Current Rotation: Week {currentWeekRotation}
            </span>
          </div>

          {/* Today's Date */}
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-medium text-slate-600">
              {format(new Date(), 'EEEE, MMM d, yyyy')}
            </span>
          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors">
            <Bell className="w-5 h-5 text-slate-400" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary-500 rounded-full" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;