/**
 * Generate seat data for the office.
 * 40 Fixed Seats + 10 Floater Seats = 50 total
 */

// ─── Seat Generation ─────────────────────────────────────────────
const generateSeats = () => {
  const seats = [];

  // 40 Fixed seats organized in rows
  for (let i = 1; i <= 40; i++) {
    const row = String.fromCharCode(64 + Math.ceil(i / 8)); // A, B, C, D, E
    const col = ((i - 1) % 8) + 1;
    seats.push({
      id: `F-${i}`,
      label: `${row}${col}`,
      type: 'fixed',
      row: row,
      column: col,
      zone: Math.ceil(i / 10), // Zones 1-4 (10 seats each)
    });
  }

  // 10 Floater seats
  for (let i = 1; i <= 10; i++) {
    seats.push({
      id: `FL-${i}`,
      label: `FL-${i}`,
      type: 'floater',
      row: 'FL',
      column: i,
      zone: 5, // Floater zone
    });
  }

  return seats;
};

export const ALL_SEATS = generateSeats();
export const FIXED_SEATS = ALL_SEATS.filter(s => s.type === 'fixed');
export const FLOATER_SEATS = ALL_SEATS.filter(s => s.type === 'floater');

export const SEAT_ZONES = [
  { id: 1, name: 'Zone A', seats: ALL_SEATS.filter(s => s.zone === 1) },
  { id: 2, name: 'Zone B', seats: ALL_SEATS.filter(s => s.zone === 2) },
  { id: 3, name: 'Zone C', seats: ALL_SEATS.filter(s => s.zone === 3) },
  { id: 4, name: 'Zone D', seats: ALL_SEATS.filter(s => s.zone === 4) },
  { id: 5, name: 'Floater Zone', seats: ALL_SEATS.filter(s => s.zone === 5) },
];

// ─── Mock Employees ──────────────────────────────────────────────
const SQUAD_NAMES = [
  'Alpha', 'Bravo', 'Charlie', 'Delta', 'Echo',
  'Foxtrot', 'Golf', 'Hotel', 'India', 'Juliet'
];

export const generateEmployees = () => {
  const employees = [];
  let id = 1;

  SQUAD_NAMES.forEach((squad, squadIndex) => {
    for (let m = 1; m <= 8; m++) {
      const batch = id <= 40 ? 1 : 2;
      employees.push({
        id: `EMP-${String(id).padStart(3, '0')}`,
        name: `Employee ${id}`,
        email: `emp${id}@company.com`,
        squad: squad,
        squadIndex: squadIndex + 1,
        batch: batch,
        memberNumber: m,
      });
      id++;
    }
  });

  return employees;
};

export const ALL_EMPLOYEES = generateEmployees();

// ─── Default logged-in user (Batch 1, Squad Alpha, Member 1) ────
export const DEFAULT_USER = ALL_EMPLOYEES[0];