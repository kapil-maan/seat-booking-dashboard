import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import SeatCard from './SeatCard';
import SeatLegend from './SeatLegend';
import { SEAT_ZONES, FIXED_SEATS, FLOATER_SEATS } from '../../utils/seatData';
import { formatDate } from '../../utils/dateHelpers';
import { Grid3X3, Layers } from 'lucide-react';

const SeatGrid = () => {
  const { selectedDate, getAvailabilityStats } = useApp();
  const [viewMode, setViewMode] = useState('zones'); // 'zones' | 'all'
  const [filterType, setFilterType] = useState('all'); // 'all' | 'fixed' | 'floater'

  if (!selectedDate) {
    return (
      <div className="card p-12 text-center">
        <Grid3X3 className="w-12 h-12 text-slate-200 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-slate-400">Select a Date First</h3>
        <p className="text-sm text-slate-300 mt-1">
          Choose a date from the calendar above to view available seats
        </p>
      </div>
    );
  }

  const stats = getAvailabilityStats(selectedDate);

  const getFilteredSeats = () => {
    switch (filterType) {
      case 'fixed':
        return FIXED_SEATS;
      case 'floater':
        return FLOATER_SEATS;
      default:
        return [...FIXED_SEATS, ...FLOATER_SEATS];
    }
  };

  return (
    <div className="card p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-800">
            Seats for {formatDate(selectedDate, 'EEEE, MMM d')}
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            {stats.totalAvailable} of {stats.totalSeats} seats available
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Filter Buttons */}
          <div className="flex bg-slate-100 rounded-lg p-0.5">
            {[
              { key: 'all', label: 'All' },
              { key: 'fixed', label: 'Fixed' },
              { key: 'floater', label: 'Floater' },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilterType(f.key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  filterType === f.key
                    ? 'bg-white text-slate-700 shadow-sm'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* View Mode */}
          <div className="flex bg-slate-100 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('zones')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'zones' ? 'bg-white shadow-sm' : ''
              }`}
              title="Zone View"
            >
              <Layers className={`w-4 h-4 ${viewMode === 'zones' ? 'text-slate-700' : 'text-slate-400'}`} />
            </button>
            <button
              onClick={() => setViewMode('all')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'all' ? 'bg-white shadow-sm' : ''
              }`}
              title="Grid View"
            >
              <Grid3X3 className={`w-4 h-4 ${viewMode === 'all' ? 'text-slate-700' : 'text-slate-400'}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-4 gap-3">
        <div className="bg-emerald-50 rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-emerald-600">{stats.fixedAvailable}</p>
          <p className="text-[10px] text-emerald-500 font-medium">Fixed Available</p>
        </div>
        <div className="bg-amber-50 rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-amber-600">{stats.floaterAvailable}</p>
          <p className="text-[10px] text-amber-500 font-medium">Floater Available</p>
        </div>
        <div className="bg-red-50 rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-red-500">{stats.totalBooked}</p>
          <p className="text-[10px] text-red-400 font-medium">Booked</p>
        </div>
        <div className="bg-primary-50 rounded-lg p-3 text-center">
          <p className="text-lg font-bold text-primary-600">{stats.totalAvailable}</p>
          <p className="text-[10px] text-primary-500 font-medium">Total Available</p>
        </div>
      </div>

      {/* Legend */}
      <SeatLegend />

      {/* Seat Grid */}
      {viewMode === 'zones' ? (
        <div className="space-y-6">
          {SEAT_ZONES.filter(zone => {
            if (filterType === 'fixed') return zone.id <= 4;
            if (filterType === 'floater') return zone.id === 5;
            return true;
          }).map((zone) => (
            <div key={zone.id}>
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-2 h-2 rounded-full ${
                  zone.id === 5 ? 'bg-amber-400' : 'bg-primary-400'
                }`} />
                <h3 className="text-sm font-semibold text-slate-600">{zone.name}</h3>
                <span className="text-xs text-slate-400">({zone.seats.length} seats)</span>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
                {zone.seats.map((seat) => (
                  <SeatCard key={seat.id} seat={seat} date={selectedDate} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
          {getFilteredSeats().map((seat) => (
            <SeatCard key={seat.id} seat={seat} date={selectedDate} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SeatGrid;