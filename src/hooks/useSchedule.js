import { useMemo } from 'react';
import { getTwoWeeks } from '../utils/dateHelpers';
import { getRotationWeek, isAllowedDay, getBatchSchedule } from '../utils/scheduleLogic';

/**
 * Hook that provides all schedule-related data for a given batch.
 */
export const useSchedule = (batch) => {
  const twoWeeks = useMemo(() => getTwoWeeks(), []);

  const schedule = useMemo(() => {
    if (!batch) return null;
    return getBatchSchedule(batch);
  }, [batch]);

  const currentWeekRotation = useMemo(() => {
    return getRotationWeek(twoWeeks.currentWeek.start);
  }, [twoWeeks]);

  const nextWeekRotation = useMemo(() => {
    return getRotationWeek(twoWeeks.nextWeek.start);
  }, [twoWeeks]);

  const enrichedCurrentWeek = useMemo(() => {
    if (!batch) return twoWeeks.currentWeek.days.map(d => ({ date: d, isAllowed: false }));
    return twoWeeks.currentWeek.days.map(date => ({
      date,
      isAllowed: isAllowedDay(date, batch),
      rotationWeek: currentWeekRotation,
    }));
  }, [batch, twoWeeks, currentWeekRotation]);

  const enrichedNextWeek = useMemo(() => {
    if (!batch) return twoWeeks.nextWeek.days.map(d => ({ date: d, isAllowed: false }));
    return twoWeeks.nextWeek.days.map(date => ({
      date,
      isAllowed: isAllowedDay(date, batch),
      rotationWeek: nextWeekRotation,
    }));
  }, [batch, twoWeeks, nextWeekRotation]);

  return {
    twoWeeks,
    schedule,
    currentWeekRotation,
    nextWeekRotation,
    enrichedCurrentWeek,
    enrichedNextWeek,
  };
};