import { format, startOfWeek, addDays, isToday, isSameDay, addWeeks, isBefore, startOfDay } from 'date-fns';

/**
 * Get the start of a week (Monday-based)
 */
export const getWeekStart = (date) => {
  return startOfWeek(date, { weekStartsOn: 1 }); // Monday
};

/**
 * Get all 5 weekdays (Mon-Fri) for a given week start
 */
export const getWeekDays = (weekStart) => {
  return Array.from({ length: 5 }, (_, i) => addDays(weekStart, i));
};

/**
 * Get current and next week's weekdays
 */
export const getTwoWeeks = () => {
  const today = new Date();
  const currentWeekStart = getWeekStart(today);
  const nextWeekStart = addWeeks(currentWeekStart, 1);

  return {
    currentWeek: {
      start: currentWeekStart,
      days: getWeekDays(currentWeekStart),
      label: `${format(currentWeekStart, 'MMM d')} - ${format(addDays(currentWeekStart, 4), 'MMM d, yyyy')}`,
    },
    nextWeek: {
      start: nextWeekStart,
      days: getWeekDays(nextWeekStart),
      label: `${format(nextWeekStart, 'MMM d')} - ${format(addDays(nextWeekStart, 4), 'MMM d, yyyy')}`,
    },
  };
};

/**
 * Format a date for display
 */
export const formatDate = (date, formatStr = 'EEE, MMM d') => {
  return format(date, formatStr);
};

/**
 * Format date as key string for lookups
 */
export const dateToKey = (date) => {
  return format(date, 'yyyy-MM-dd');
};

/**
 * Check if a date is today
 */
export const checkIsToday = (date) => isToday(date);

/**
 * Check if two dates are the same day
 */
export const checkIsSameDay = (date1, date2) => isSameDay(date1, date2);

/**
 * Check if a date is in the past
 */
export const isPastDate = (date) => {
  return isBefore(startOfDay(date), startOfDay(new Date()));
};

/**
 * Get day name
 */
export const getDayName = (date) => format(date, 'EEEE');