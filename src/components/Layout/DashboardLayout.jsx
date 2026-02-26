import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { useApp } from '../../context/AppContext';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

const NOTIF_STYLES = {
  success: {
    bg: 'bg-emerald-50 border-emerald-200',
    text: 'text-emerald-700',
    icon: CheckCircle,
  },
  error: {
    bg: 'bg-red-50 border-red-200',
    text: 'text-red-700',
    icon: AlertCircle,
  },
  info: {
    bg: 'bg-blue-50 border-blue-200',
    text: 'text-blue-700',
    icon: Info,
  },
};

const DashboardLayout = ({ children }) => {
  const { notifications, dismissNotification } = useApp();

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />

      <div className="ml-64 min-h-screen">
        <Header />

        {/* Notification Stack */}
        {notifications.length > 0 && (
          <div className="fixed top-4 right-4 z-50 space-y-2 w-80">
            {notifications.map((notif) => {
              const style = NOTIF_STYLES[notif.type] || NOTIF_STYLES.info;
              const NotifIcon = style.icon;
              return (
                <div
                  key={notif.id}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg animate-slide-in ${style.bg}`}
                >
                  <NotifIcon className={`w-4 h-4 ${style.text} shrink-0`} />
                  <p className={`text-sm font-medium flex-1 ${style.text}`}>{notif.message}</p>
                  <button
                    onClick={() => dismissNotification(notif.id)}
                    className={`${style.text} hover:opacity-70`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Main Content */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;