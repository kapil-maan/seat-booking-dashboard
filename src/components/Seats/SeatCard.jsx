import React from 'react';
import { useApp } from '../../context/AppContext';
import { Armchair, User, Star } from 'lucide-react';

const SeatCard = ({ seat, date }) => {
  const { getSeatStatus, openBookingModal, user } = useApp();
  const { status, booking } = getSeatStatus(seat.id, date);

  const isFloater = seat.type === 'floater';

  // ── Determine Visual Styles ────────────────────────
  let containerClass = 'relative group flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all duration-150 min-h-[90px] ';
  let iconColor = '';
  let labelColor = '';
  let isClickable = false;

  switch (status) {
    case 'available':
      containerClass += 'bg-emerald-50 border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer';
      iconColor = 'text-emerald-500';
      labelColor = 'text-emerald-700';
      isClickable = true;
      break;
    case 'my-booking':
      containerClass += 'bg-primary-50 border-primary-400 shadow-sm shadow-primary-100';
      iconColor = 'text-primary-600';
      labelColor = 'text-primary-700';
      break;
    case 'booked':
      containerClass += 'bg-red-50 border-red-200 opacity-75 cursor-not-allowed';
      iconColor = 'text-red-400';
      labelColor = 'text-red-500';
      break;
    default:
      containerClass += 'bg-slate-50 border-slate-200 opacity-50 cursor-not-allowed';
      iconColor = 'text-slate-400';
      labelColor = 'text-slate-500';
  }

  const handleClick = () => {
    if (isClickable && date) {
      openBookingModal(seat, date);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={!isClickable}
      className={containerClass}
      title={
        status === 'booked'
          ? `Booked by ${booking?.employeeName}`
          : status === 'my-booking'
          ? 'Your booking'
          : `Seat ${seat.label} - Click to book`
      }
    >
      {/* Floater Badge */}
      {isFloater && (
        <span className="absolute -top-1.5 -right-1.5">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
        </span>
      )}

      {/* Seat Icon */}
      {status === 'booked' || status === 'my-booking' ? (
        <User className={`w-5 h-5 ${iconColor}`} />
      ) : (
        <Armchair className={`w-5 h-5 ${iconColor}`} />
      )}

      {/* Seat Label */}
      <span className={`text-xs font-bold mt-1.5 ${labelColor}`}>
        {seat.label}
      </span>

      {/* Status Text */}
      <span className={`text-[9px] mt-0.5 ${
        status === 'my-booking' ? 'text-primary-500 font-semibold' :
        status === 'booked' ? 'text-red-400' :
        'text-emerald-500'
      }`}>
        {status === 'my-booking' ? 'You' : status === 'booked' ? 'Taken' : 'Open'}
      </span>

      {/* Hover indicator for available seats */}
      {isClickable && (
        <div className="absolute inset-0 rounded-xl bg-emerald-400/0 group-hover:bg-emerald-400/5 transition-colors" />
      )}
    </button>
  );
};

export default SeatCard;