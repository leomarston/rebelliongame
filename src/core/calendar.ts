/**
 * Orbis Calendar per canon §6 and 03-simulation.md §1.1 (SIM-T01).
 * 12 months x 30 days; Day 1 = 1 Veld 2041.
 * Weekly gate: day mod 7 == 0. Monthly gate: day mod 30 == 0. Day 1 runs no gates.
 */

export const MONTHS = [
  "Veld",
  "Corun",
  "Maris",
  "Avel",
  "Junos",
  "Serot",
  "Helion",
  "Aster",
  "Ombre",
  "Novem",
  "Frost",
  "Ender",
] as const;

export const START_YEAR = 2041;

export interface OrbisDate {
  day: number; // absolute day, 1-based
  dayOfMonth: number; // 1-30
  month: number; // 0-11
  monthName: string;
  year: number;
}

export function orbisDate(day: number): OrbisDate {
  const month = Math.floor((day - 1) / 30) % 12;
  const dayOfMonth = ((day - 1) % 30) + 1;
  const year = START_YEAR + Math.floor((day - 1) / 360);
  return { day, dayOfMonth, month, monthName: MONTHS[month]!, year };
}

export function dateLabel(day: number): string {
  const d = orbisDate(day);
  return `${d.dayOfMonth} ${d.monthName} ${d.year}`;
}

export function isWeeklyGate(day: number): boolean {
  return day % 7 === 0;
}

export function isMonthlyGate(day: number): boolean {
  return day % 30 === 0;
}
