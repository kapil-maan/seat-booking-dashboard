import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatDate, isPastDate } from '../../utils/dateHelpers';
import { getScheduleInfo } from '../../utils/scheduleLogic';
import {
  Calendar,
  MapPin,
  Trash2,
  ClipboardList,
  Star,
  Clock,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { parseISO } from 'date-fns';

const MyBookings = () => {
  const { getMyBookings, cancelBooking, notify, user } = useApp();
  const [cancellingId, setCancellingId] = useState(null);

  const bookings = getMyBookings();

  const handleCancel = (dateKey, seatId) => {
    setCancellingId(`${dateKey}-${seatId}`);

    setTimeout(() => {
      const date = parseISO(dateKey);
      const result = cancelBooking(date, seatId);

      if (result.success) {
        notify('Booking cancelled successfully', 'success');
      } else {
        notify(result.message, 'error');
      }

      setCancellingId(null);
    }, 300);
  };

  const upcomingBookings = bookings.filter(b => !isPastDate(parseISO(b.dateKey)));
  const pastBookings = bookings.filter(b => isPastDate(parseISO(b.dateKey)));

  if (bookings.length === 0) {
    return (
      <div className="card p-12 text-center">
        <ClipboardList className="w-16 h-16 text-slate-200 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-slate-400">No Bookings Yet</h3>
        <p className="text-sm text-slate-300 mt-1 max-w-sm mx-auto">
          You haven't booked any seats. Go to the booking page to reserve your workspace.
        </p>
      </div>
    );
  }

  const renderBookingCard = (booking, isPast = false) => {
    const date = parseISO(booking.dateKey);
    const isFloater = booking.seat?.type === 'floater';
    const isCancelling = cancellingId === `${booking.dateKey}-${booking.seatId}`;
    const scheduleInfo = getScheduleInfo(date, user?.batch);

    return (
      <div
        key={`${booking.dateKey}-${booking.seatId}`}
        className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
          isPast
            ? 'bg-slate-50 border-slate-100 opacity-60'
            : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
        }`}
      >
        {/* Date Column */}
        <div className={`flex flex-col items-center justify-center w-16 h-16 rounded-xl ${
          isPast ? 'bg-slate-100' : 'bg-primary-50'
        }`}>
          <span className={`text-xs font-bold uppercase ${
            isPast ? 'text-slate-400' : 'text-primary-500'
          }`}>
            {formatDate(date, 'EEE')}
          </span>
          <span className={`text-xl font-bold ${
            isPast ? 'text-slate-500' : 'text-primary-700'
          }`}>
            {formatDate(date, 'd')}
          </span>
          <span className={`text-[10px] ${
            isPast ? 'text-slate-400' : 'text-primary-400'
          }`}>
            {formatDate(date, 'MMM')}
          </span>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold text-slate-700">
              Seat {booking.seat?.label || booking.seatId}
            </h4>
            {isFloater ? (
              <span className="badge bg-amber-100 text-amber-700 text-[10px]">
                <Star className="w-2.5 h-2.5 mr-0.5" /> Floater
              </span>
            ) : (
              <span className="badge bg-primary-100 text-primary-700 text-[10px]">Fixed</span>
            )}
          </div>
          <div className="flex items-center gap-3 mt-1">
            <div className="flex items-center gap-1 text-xs text-slate-400">
              <Calendar className="w-3 h-3" />
              {formatDate(date, 'EEEE, MMM d, yyyy')}
            </div>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <div className="flex items-center gap-1 text-xs text-slate-400">
              <MapPin className="w-3 h-3" />
              {booking.seat?.zone === 5 ? 'Floater Zone' : `Zone ${booking.seat?.row}`}
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-400">
              <Clock className="w-3 h-3" />
              Week {scheduleInfo.rotationWeek}
            </div>
          </div>
        </div>

        {/* Status & Actions */}
        <div className="flex items-center gap-2">
          {isPast ? (
            <span className="badge bg-slate-100 text-slate-500">
              <CheckCircle className="w-3 h-3 mr-1" /> Completed
            </span>
          ) : (
            <>
              <span className="badge bg-emerald-100 text-emerald-700">
                <CheckCircle className="w-3 h-3 mr-1" /> Confirmed
              </span>
              <button
                onClick={() => handleCancel(booking.dateKey, booking.seatId)}
                disabled={isCancelling}
                className="btn-danger text-xs py-1.5 px-3 flex items-center gap-1.5"
              >
                {isCancelling ? (
                  <div className="w-3 h-3 border-2 border-red-300 border-t-red-600 rounded-full animate-spin" />
                ) : (
                  <Trash2 className="w-3 h-3" />
                )}
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-primary-600">{bookings.length}</p>
          <p className="text-xs text-slate-400 font-medium mt-1">Total Bookings</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-emerald-600">{upcomingBookings.length}</p>
          <p className="text-xs text-slate-400 font-medium mt-1">Upcoming</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-slate-400">{pastBookings.length}</p>
          <p className="text-xs text-slate-400 font-medium mt-1">Past</p>
        </div>
      </div>

      {/* Upcoming Bookings */}
      {upcomingBookings.length > 0 && (
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-4 h-4 text-emerald-500" />
            <h3 className="text-sm font-bold text-slate-700">Upcoming Bookings</h3>
            <span className="badge bg-emerald-100 text-emerald-700">{upcomingBookings.length}</span>
          </div>
          <div className="space-y-3">
            {upcomingBookings.map(b => renderBookingCard(b, false))}
          </div>
        </div>
      )}

      {/* Past Bookings */}
      {pastBookings.length > 0 && (
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-slate-400" />
            <h3 className="text-sm font-bold text-slate-700">Past Bookings</h3>
            <span className="badge bg-slate-100 text-slate-500">{pastBookings.length}</span>
          </div>
          <div className="space-y-3">
            {pastBookings.map(b => renderBookingCard(b, true))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;