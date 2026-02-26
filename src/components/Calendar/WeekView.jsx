import React from 'react';
import { useApp } from '../../context/AppContext';
import { useSchedule } from '../../hooks/useSchedule';
import { formatDate, checkIsToday, checkIsSameDay, isPastDate } from '../../utils/dateHelpers';
import { CalendarDays, Lock, Check } from 'lucide-react';

const WeekView = () => {
  const { user, selectedDate, selectDate, getAvailabilityStats } = useApp();
  const { twoWeeks, enrichedCurrentWeek, enrichedNextWeek, currentWeekRotation, nextWeekRotation } = useSchedule(user?.batch);

  const renderWeek = (days, weekLabel, rotationWeek) => (
    <div className="space-y-3">
      {/* Week Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-4 h-4 text-slate-400" />
          <h3 className="text-sm font-semibold text-slate-700">{weekLabel}</h3>
        </div>
        <span className="badge bg-slate-100 text-slate-600">
          Rotation Week {rotationWeek}
        </span>
      </div>

      {/* Day Cards */}
      <div className="grid grid-cols-5 gap-2">
        {days.map(({ date, isAllowed }) => {
          const isSelected = selectedDate && checkIsSameDay(date, selectedDate);
          const today = checkIsToday(date);
          const past = isPastDate(date);
          const stats = getAvailabilityStats(date);

          let cardClass = 'relative flex flex-col items-center p-3 rounded-xl border-2 transition-all duration-150 cursor-pointer ';

          if (!isAllowed) {
            cardClass += 'bg-slate-50 border-slate-100 opacity-50 cursor-not-allowed';
          } else if (past) {
            cardClass += 'bg-slate-50 border-slate-100 opacity-60 cursor-not-allowed';
          } else if (isSelected) {
            cardClass += 'bg-primary-50 border-primary-400 shadow-sm shadow-primary-100';
          } else {
            cardClass += 'bg-white border-slate-200 hover:border-primary-300 hover:shadow-sm';
          }

          return (
            <button
              key={date.toISOString()}
              onClick={() => {
                if (isAllowed && !past) selectDate(date);
              }}
              disabled={!isAllowed || past}
              className={cardClass}
            >
              {/* Today Badge */}
              {today && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 badge bg-primary-600 text-white text-[9px]">
                  Today
                </span>
              )}

              {/* Day Name */}
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${
                isSelected ? 'text-primary-600' : 'text-slate-400'
              }`}>
                {formatDate(date, 'EEE')}
              </span>

              {/* Date Number */}
              <span className={`text-lg font-bold mt-0.5 ${
                isSelected ? 'text-primary-700' : 'text-slate-800'
              }`}>
                {formatDate(date, 'd')}
              </span>

              {/* Month */}
              <span className="text-[10px] text-slate-400 mt-0.5">
                {formatDate(date, 'MMM')}
              </span>

              {/* Status */}
              {isAllowed && !past ? (
                <div className="flex items-center gap-1 mt-2">
                  <Check className="w-3 h-3 text-emerald-500" />
                  <span className="text-[10px] text-emerald-600 font-medium">
                    {stats.totalAvailable} seats
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-1 mt-2">
                  <Lock className="w-3 h-3 text-slate-300" />
                  <span className="text-[10px] text-slate-400">
                    {!isAllowed ? 'Not your day' : 'Past'}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="card p-6 space-y-6">
      <div>
        <h2 className="text-base font-bold text-slate-800">Select a Date</h2>
        <p className="text-sm text-slate-400 mt-0.5">
          Choose from your allowed days (Batch {user?.batch})
        </p>
      </div>

      {/* Current Week */}
      {renderWeek(enrichedCurrentWeek, twoWeeks.currentWeek.label, currentWeekRotation)}

      {/* Divider */}
      <div className="border-t border-dashed border-slate-200" />

      {/* Next Week */}
      {renderWeek(enrichedNextWeek, twoWeeks.nextWeek.label, nextWeekRotation)}
    </div>
  );
};

export default WeekView;