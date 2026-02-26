import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { DEFAULT_USER, ALL_SEATS } from '../utils/seatData';
import { dateToKey } from '../utils/dateHelpers';
import { isAllowedDay } from '../utils/scheduleLogic';

// ─── Initial State ───────────────────────────────────────────────
const initialState = {
  user: null,
  isAuthenticated: false,
  bookings: {}, // { 'yyyy-MM-dd': { 'seatId': { employeeId, employeeName, bookedAt } } }
  selectedDate: null,
  selectedSeat: null,
  showBookingModal: false,
  notifications: [],
  activeView: 'dashboard', // 'dashboard' | 'book' | 'my-bookings'
};

// ─── Action Types ────────────────────────────────────────────────
const ACTIONS = {
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  SET_SELECTED_DATE: 'SET_SELECTED_DATE',
  SET_SELECTED_SEAT: 'SET_SELECTED_SEAT',
  OPEN_BOOKING_MODAL: 'OPEN_BOOKING_MODAL',
  CLOSE_BOOKING_MODAL: 'CLOSE_BOOKING_MODAL',
  BOOK_SEAT: 'BOOK_SEAT',
  CANCEL_BOOKING: 'CANCEL_BOOKING',
  ADD_NOTIFICATION: 'ADD_NOTIFICATION',
  DISMISS_NOTIFICATION: 'DISMISS_NOTIFICATION',
  SET_ACTIVE_VIEW: 'SET_ACTIVE_VIEW',
};

// ─── Reducer ─────────────────────────────────────────────────────
function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.LOGIN:
      return { ...state, user: action.payload, isAuthenticated: true };

    case ACTIONS.LOGOUT:
      return { ...initialState };

    case ACTIONS.SET_SELECTED_DATE:
      return { ...state, selectedDate: action.payload, selectedSeat: null };

    case ACTIONS.SET_SELECTED_SEAT:
      return { ...state, selectedSeat: action.payload };

    case ACTIONS.OPEN_BOOKING_MODAL:
      return {
        ...state,
        showBookingModal: true,
        selectedSeat: action.payload.seat,
        selectedDate: action.payload.date || state.selectedDate,
      };

    case ACTIONS.CLOSE_BOOKING_MODAL:
      return { ...state, showBookingModal: false, selectedSeat: null };

    case ACTIONS.BOOK_SEAT: {
      const { dateKey, seatId, employeeId, employeeName } = action.payload;
      const updatedBookings = { ...state.bookings };
      if (!updatedBookings[dateKey]) updatedBookings[dateKey] = {};
      updatedBookings[dateKey] = {
        ...updatedBookings[dateKey],
        [seatId]: { employeeId, employeeName, bookedAt: new Date().toISOString() },
      };
      return { ...state, bookings: updatedBookings, showBookingModal: false, selectedSeat: null };
    }

    case ACTIONS.CANCEL_BOOKING: {
      const { dateKey, seatId } = action.payload;
      const updatedBookings = { ...state.bookings };
      if (updatedBookings[dateKey]) {
        const dayBookings = { ...updatedBookings[dateKey] };
        delete dayBookings[seatId];
        updatedBookings[dateKey] = dayBookings;
      }
      return { ...state, bookings: updatedBookings };
    }

    case ACTIONS.ADD_NOTIFICATION:
      return {
        ...state,
        notifications: [...state.notifications, { id: action.payload.id, ...action.payload }],
      };

    case ACTIONS.DISMISS_NOTIFICATION:
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload),
      };

    case ACTIONS.SET_ACTIVE_VIEW:
      return { ...state, activeView: action.payload };

    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────
const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const login = useCallback((employee) => {
    dispatch({ type: ACTIONS.LOGIN, payload: employee });
  }, []);

  const logout = useCallback(() => {
    dispatch({ type: ACTIONS.LOGOUT });
  }, []);

  const selectDate = useCallback((date) => {
    dispatch({ type: ACTIONS.SET_SELECTED_DATE, payload: date });
  }, []);

  const selectSeat = useCallback((seat) => {
    dispatch({ type: ACTIONS.SET_SELECTED_SEAT, payload: seat });
  }, []);

  const openBookingModal = useCallback((seat, date) => {
    dispatch({ type: ACTIONS.OPEN_BOOKING_MODAL, payload: { seat, date } });
  }, []);

  const closeBookingModal = useCallback(() => {
    dispatch({ type: ACTIONS.CLOSE_BOOKING_MODAL });
  }, []);

  const bookSeat = useCallback((date, seatId) => {
    if (!state.user) return { success: false, message: 'Not logged in' };

    const dk = dateToKey(date);

    if (!isAllowedDay(date, state.user.batch)) {
      return { success: false, message: 'This day is not in your batch schedule.' };
    }

    if (state.bookings[dk]?.[seatId]) {
      return { success: false, message: 'This seat is already booked.' };
    }

    const existingBooking = state.bookings[dk]
      ? Object.entries(state.bookings[dk]).find(
          ([, booking]) => booking.employeeId === state.user.id
        )
      : null;

    if (existingBooking) {
      return { success: false, message: 'You already have a seat booked for this date.' };
    }

    dispatch({
      type: ACTIONS.BOOK_SEAT,
      payload: {
        dateKey: dk,
        seatId,
        employeeId: state.user.id,
        employeeName: state.user.name,
      },
    });

    return { success: true, message: 'Seat booked successfully!' };
  }, [state.user, state.bookings]);

  const cancelBooking = useCallback((date, seatId) => {
    const dk = dateToKey(date);
    const booking = state.bookings[dk]?.[seatId];
    if (!booking || booking.employeeId !== state.user?.id) {
      return { success: false, message: 'Booking not found or unauthorized.' };
    }
    dispatch({ type: ACTIONS.CANCEL_BOOKING, payload: { dateKey: dk, seatId } });
    return { success: true, message: 'Booking cancelled.' };
  }, [state.bookings, state.user]);

  const notify = useCallback((message, type = 'info') => {
    // Use a unique ID based on time + random to avoid collisions
    const id = Date.now() + Math.random();
    dispatch({ type: ACTIONS.ADD_NOTIFICATION, payload: { id, message, type } });
    setTimeout(() => {
      dispatch({ type: ACTIONS.DISMISS_NOTIFICATION, payload: id });
    }, 4000);
  }, []);

  const dismissNotification = useCallback((id) => {
    dispatch({ type: ACTIONS.DISMISS_NOTIFICATION, payload: id });
  }, []);

  const setActiveView = useCallback((view) => {
    dispatch({ type: ACTIONS.SET_ACTIVE_VIEW, payload: view });
  }, []);

  // ── Derived Data Helpers ─────────────────────────────────────
  const getSeatStatus = useCallback((seatId, date) => {
    const dk = dateToKey(date);
    const booking = state.bookings[dk]?.[seatId];
    if (booking) {
      return {
        status: booking.employeeId === state.user?.id ? 'my-booking' : 'booked',
        booking,
      };
    }
    return { status: 'available', booking: null };
  }, [state.bookings, state.user]);

  const getMyBookings = useCallback(() => {
    if (!state.user) return [];
    const myBookings = [];
    Object.entries(state.bookings).forEach(([dateKey, dayBookings]) => {
      Object.entries(dayBookings).forEach(([seatId, booking]) => {
        if (booking.employeeId === state.user.id) {
          const seat = ALL_SEATS.find(s => s.id === seatId);
          myBookings.push({ dateKey, seatId, seat, ...booking });
        }
      });
    });
    return myBookings.sort((a, b) => a.dateKey.localeCompare(b.dateKey));
  }, [state.bookings, state.user]);

  const getAvailabilityStats = useCallback((date) => {
    const dk = dateToKey(date);
    const dayBookings = state.bookings[dk] || {};
    const bookedCount = Object.keys(dayBookings).length;
    const fixedBooked = Object.keys(dayBookings).filter(id => id.startsWith('F-')).length;
    const floaterBooked = Object.keys(dayBookings).filter(id => id.startsWith('FL-')).length;
    return {
      totalSeats: 50,
      fixedTotal: 40,
      floaterTotal: 10,
      fixedBooked,
      floaterBooked,
      fixedAvailable: 40 - fixedBooked,
      floaterAvailable: 10 - floaterBooked,
      totalBooked: bookedCount,
      totalAvailable: 50 - bookedCount,
    };
  }, [state.bookings]);

  const value = {
    ...state,
    login,
    logout,
    selectDate,
    selectSeat,
    openBookingModal,
    closeBookingModal,
    bookSeat,
    cancelBooking,
    notify,
    dismissNotification,
    setActiveView,
    getSeatStatus,
    getMyBookings,
    getAvailabilityStats,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

export default AppContext;
