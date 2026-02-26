import React from 'react';
import { useApp } from '../../context/AppContext';
import { useSchedule } from '../../hooks/useSchedule';
import { formatDate, checkIsToday, isPastDate } from '../../utils/dateHelpers';
import {
  Armchair,
  Users,
  CalendarCheck,
  TrendingUp,
  ArrowRight,
  Star,
  Clock,
  CheckCircle2,
} from 'lucide-react';

const StatsOverview = () => {
  const { user, getAvailabilityStats, getMyBookings, setActiveView, selectDate } = useApp();
  const { enrichedCurrentWeek, enrichedNextWeek, currentWeekRotation, nextWeekRotation } = useSchedule(user?.batch);

  const myBookings = getMyBookings();
  const todayDate = new Date();

  // Find the next allowed day
  const allDays = [...enrichedCurrentWeek, ...enrichedNextWeek];
  const nextAllowedDay = allDays.find(
    d => d.isAllowed && !isPastDate(d.date)
  );

  const todayStats = getAvailabilityStats(todayDate);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary-600 to-indigo-600 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative">
          <p className="text-primary-200 text-sm">Welcome back,</p>
          <h2 className="text-2xl font-bold mt-1">{user?.name}</h2>
          <p className="text-primary-200 text-sm mt-1">
            Squad {user?.squad} · Batch {user?.batch} · Member #{user?.memberNumber}
          </p>

          <div className="flex items-center gap-4 mt-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
              <p className="text-xs text-primary-200">Current Rotation</p>
              <p className="text-lg font-bold">Week {currentWeekRotation}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
              <p className="text-xs text-primary-200">Next Rotation</p>
              <p className="text-lg font-bold">Week {nextWeekRotation}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
              <p className="text-xs text-primary-200">Your Bookings</p>
              <p className="text-lg font-bold">{myBookings.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium">Today's Available</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">{todayStats.totalAvailable}</p>
              <p className="text-xs text-slate-400 mt-1">of {todayStats.totalSeats} seats</p>
            </div>
            <div className="w-11 h-11 bg-emerald-50 rounded-xl flex items-center justify-center">
              <Armchair className="w-5 h-5 text-emerald-500" />
            </div>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium">Fixed Available</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">{todayStats.fixedAvailable}</p>
              <p className="text-xs text-slate-400 mt-1">of {todayStats.fixedTotal} fixed</p>
            </div>
            <div className="w-11 h-11 bg-primary-50 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-primary-500" />
            </div>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium">Floaters Free</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">{todayStats.floaterAvailable}</p>
              <p className="text-xs text-slate-400 mt-1">of {todayStats.floaterTotal} floater</p>
            </div>
            <div className="w-11 h-11 bg-amber-50 rounded-xl flex items-center justify-center">
              <Star className="w-5 h-5 text-amber-500" />
            </div>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium">My Bookings</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">{myBookings.length}</p>
              <p className="text-xs text-slate-400 mt-1">active reservations</p>
            </div>
            <div className="w-11 h-11 bg-violet-50 rounded-xl flex items-center justify-center">
              <CalendarCheck className="w-5 h-5 text-violet-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Two Columns: Schedule Overview + Quick Actions */}
      <div className="grid grid-cols-2 gap-6">
        {/* Your Schedule This Fortnight */}
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-primary-500" />
            <h3 className="text-sm font-bold text-slate-700">Your Schedule (2 Weeks)</h3>
          </div>

          <div className="space-y-4">
            {/* Current Week */}
            <div>
              <p className="text-xs text-slate-400 font-medium mb-2">
                This Week (Rotation {currentWeekRotation})
              </p>
              <div className="flex gap-1.5">
                {enrichedCurrentWeek.map(({ date, isAllowed }) => (
                  <div
                    key={date.toISOString()}
                    className={`flex-1 text-center py-2 rounded-lg text-xs font-medium transition-all ${
                      checkIsToday(date)
                        ? 'bg-primary-600 text-white ring-2 ring-primary-300'
                        : isAllowed
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-50 text-slate-400 border border-slate-100'
                    }`}
                  >
                    <span className="block text-[10px]">{formatDate(date, 'EEE')}</span>
                    <span className="block font-bold">{formatDate(date, 'd')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Week */}
            <div>
              <p className="text-xs text-slate-400 font-medium mb-2">
                Next Week (Rotation {nextWeekRotation})
              </p>
              <div className="flex gap-1.5">
                {enrichedNextWeek.map(({ date, isAllowed }) => (
                  <div
                    key={date.toISOString()}
                    className={`flex-1 text-center py-2 rounded-lg text-xs font-medium ${
                      isAllowed
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-50 text-slate-400 border border-slate-100'
                    }`}
                  >
                    <span className="block text-[10px]">{formatDate(date, 'EEE')}</span>
                    <span className="block font-bold">{formatDate(date, 'd')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-[11px] text-slate-500">Your days</span>
            </div>
            <div className="flex items-center gap-1.5 ml-3">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="text-[11px] text-slate-500">Not assigned</span>
            </div>
          </div>
        </div>

        {/* Quick Actions + Next Allowed Day */}
        <div className="space-y-4">
          {/* Next Allowed Day */}
          {nextAllowedDay && (
            <div className="card p-5 border-l-4 border-l-emerald-400">
              <p className="text-xs text-slate-400 font-medium">Next Office Day</p>
              <p className="text-lg font-bold text-slate-800 mt-1">
                {formatDate(nextAllowedDay.date, 'EEEE, MMM d')}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="badge bg-emerald-100 text-emerald-700">
                  Rotation Week {nextAllowedDay.rotationWeek}
                </span>
                <span className="text-xs text-slate-400">
                  {getAvailabilityStats(nextAllowedDay.date).totalAvailable} seats available
                </span>
              </div>
              <button
                onClick={() => {
                  selectDate(nextAllowedDay.date);
                  setActiveView('book');
                }}
                className="btn-primary text-xs mt-3 flex items-center gap-1.5"
              >
                Book Now
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Quick Actions */}
          <div className="card p-5">
            <h3 className="text-sm font-bold text-slate-700 mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => setActiveView('book')}
                className="w-full flex items-center gap-3 p-3 rounded-lg bg-primary-50 hover:bg-primary-100 transition-colors text-left"
              >
                <Armchair className="w-5 h-5 text-primary-600" />
                <div>
                  <p className="text-sm font-medium text-primary-700">Book a Seat</p>
                  <p className="text-xs text-primary-500">Reserve your workspace</p>
                </div>
                <ArrowRight className="w-4 h-4 text-primary-400 ml-auto" />
              </button>

              <button
                onClick={() => setActiveView('my-bookings')}
                className="w-full flex items-center gap-3 p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors text-left"
              >
                <CalendarCheck className="w-5 h-5 text-slate-500" />
                <div>
                  <p className="text-sm font-medium text-slate-700">View Bookings</p>
                  <p className="text-xs text-slate-400">Manage reservations</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 ml-auto" />
              </button>
            </div>
          </div>

          {/* Recent Bookings Preview */}
          {myBookings.length > 0 && (
            <div className="card p-5">
              <h3 className="text-sm font-bold text-slate-700 mb-3">Recent Bookings</h3>
              <div className="space-y-2">
                {myBookings.slice(0, 3).map((booking) => (
                  <div
                    key={`${booking.dateKey}-${booking.seatId}`}
                    className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <div>
                        <p className="text-xs font-medium text-slate-700">
                          Seat {booking.seat?.label}
                        </p>
                        <p className="text-[11px] text-slate-400">{booking.dateKey}</p>
                      </div>
                    </div>
                    <span className={`badge text-[10px] ${
                      booking.seat?.type === 'floater'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-primary-100 text-primary-700'
                    }`}>
                      {booking.seat?.type === 'floater' ? 'Floater' : 'Fixed'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};



export default StatsOverview;