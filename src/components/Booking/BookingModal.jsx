import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatDate } from '../../utils/dateHelpers';
import { X, Armchair, Calendar, MapPin, Star, AlertTriangle, CheckCircle } from 'lucide-react';

const BookingModal = () => {
  const {
    showBookingModal,
    closeBookingModal,
    selectedSeat,
    selectedDate,
    bookSeat,
    notify,
    user,
  } = useApp();

  const [isConfirming, setIsConfirming] = useState(false);

  if (!showBookingModal || !selectedSeat || !selectedDate) return null;

  const isFloater = selectedSeat.type === 'floater';

  const handleConfirm = () => {
    setIsConfirming(true);

    // Simulate slight delay for UX
    setTimeout(() => {
      const result = bookSeat(selectedDate, selectedSeat.id);

      if (result.success) {
        notify(result.message, 'success');
      } else {
        notify(result.message, 'error');
      }

      setIsConfirming(false);
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
        onClick={closeBookingModal}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scale-in">
        {/* Header */}
        <div className={`px-6 py-5 ${isFloater ? 'bg-gradient-to-r from-amber-50 to-orange-50' : 'bg-gradient-to-r from-primary-50 to-blue-50'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isFloater ? 'bg-amber-100' : 'bg-primary-100'
              }`}>
                <Armchair className={`w-5 h-5 ${isFloater ? 'text-amber-600' : 'text-primary-600'}`} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Confirm Booking</h3>
                <p className="text-xs text-slate-500">Review your selection</p>
              </div>
            </div>
            <button
              onClick={closeBookingModal}
              className="p-2 rounded-lg hover:bg-white/60 transition-colors"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          {/* Booking Details */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <Calendar className="w-4 h-4 text-slate-400" />
              <div>
                <p className="text-xs text-slate-400">Date</p>
                <p className="text-sm font-semibold text-slate-700">
                  {formatDate(selectedDate, 'EEEE, MMMM d, yyyy')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <MapPin className="w-4 h-4 text-slate-400" />
              <div>
                <p className="text-xs text-slate-400">Seat</p>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-slate-700">
                    {selectedSeat.label}
                  </p>
                  {isFloater && (
                    <span className="badge bg-amber-100 text-amber-700">
                      <Star className="w-3 h-3 mr-1" />
                      Floater
                    </span>
                  )}
                  {!isFloater && (
                    <span className="badge bg-primary-100 text-primary-700">
                      Fixed
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <Armchair className="w-4 h-4 text-slate-400" />
              <div>
                <p className="text-xs text-slate-400">Zone</p>
                <p className="text-sm font-semibold text-slate-700">
                  {selectedSeat.zone === 5 ? 'Floater Zone' : `Zone ${selectedSeat.row}`}
                </p>
              </div>
            </div>
          </div>

          {/* Floater Warning */}
          {isFloater && (
            <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-amber-700">Floater Seat Notice</p>
                <p className="text-xs text-amber-600 mt-0.5">
                  Floater seats are shared and may not be in a fixed location. Please check the floor map on arrival.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center gap-3">
          <button
            onClick={closeBookingModal}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={isConfirming}
            className="btn-primary flex-1 flex items-center justify-center gap-2"
          >
            {isConfirming ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Booking...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4" />
                Confirm Booking
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;