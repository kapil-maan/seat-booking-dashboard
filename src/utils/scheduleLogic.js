import { getDayName, getWeekStart } from './dateHelpers';

// ─── Configuration ───────────────────────────────────────────────
// Reference date: a known Week 1 Monday.
const REFERENCE_WEEK1_START = new Date('2025-01-06'); // A known Week 1 Monday

// ─── Batch Schedule Definition ──────────────────────────────────
const BATCH_SCHEDULE = {
  1: {
    week1: ['Monday', 'Tuesday', 'Wednesday'],
    week2: ['Thursday', 'Friday'],
  },
  2: {
    week1: ['Thursday', 'Friday'],
    week2: ['Monday', 'Tuesday', 'Wednesday'],
  },
};

/**
 * Determine if a given date falls in Week 1 or Week 2 of the rotation.
 */
export const getRotationWeek = (date) => {
  const weekStart = getWeekStart(date);
  const refStart = getWeekStart(REFERENCE_WEEK1_START);

  const diffTime = weekStart.getTime() - refStart.getTime();
  const diffWeeks = Math.round(diffTime / (7 * 24 * 60 * 60 * 1000));

  // Even = Week 1, Odd = Week 2; handles negatives correctly
  const weekNumber = ((diffWeeks % 2) + 2) % 2;
  return weekNumber === 0 ? 1 : 2;
};

/**
 * Check if a specific date is an allowed booking day for a batch.
 */
export const isAllowedDay = (date, batch) => {
  const rotationWeek = getRotationWeek(date);
  const dayName = getDayName(date);
  const schedule = BATCH_SCHEDULE[batch];
  if (!schedule) return false;

  return rotationWeek === 1
    ? schedule.week1.includes(dayName)
    : schedule.week2.includes(dayName);
};

/**
 * Get schedule info for a batch on a given date.
 */
export const getScheduleInfo = (date, batch) => {
  const rotationWeek = getRotationWeek(date);
  const dayName = getDayName(date);
  const schedule = BATCH_SCHEDULE[batch];
  const batchDays = schedule
    ? rotationWeek === 1 ? schedule.week1 : schedule.week2
    : [];

  return {
    isAllowed: batchDays.includes(dayName),
    rotationWeek,
    dayName,
    batchDays,
  };
};

/**
 * Get full schedule for a batch.
 */
export const getBatchSchedule = (batch) => BATCH_SCHEDULE[batch];

/**
 * Get the other batch number.
 */
export const getOtherBatch = (batch) => (batch === 1 ? 2 : 1);
