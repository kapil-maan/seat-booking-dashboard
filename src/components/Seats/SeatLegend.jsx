import React from 'react';

const LEGENDS = [
  { color: 'bg-emerald-100 border-emerald-300', label: 'Available', dot: 'bg-emerald-500' },
  { color: 'bg-red-50 border-red-300', label: 'Booked', dot: 'bg-red-500' },
  { color: 'bg-primary-100 border-primary-400', label: 'Your Booking', dot: 'bg-primary-600' },
  { color: 'bg-amber-50 border-amber-300', label: 'Floater', dot: 'bg-amber-500' },
  { color: 'bg-slate-100 border-slate-200', label: 'Not Available', dot: 'bg-slate-400' },
];

const SeatLegend = () => {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {LEGENDS.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${item.dot}`} />
          <span className="text-xs text-slate-500 font-medium">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default SeatLegend;