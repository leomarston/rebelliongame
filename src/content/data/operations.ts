/**
 * The standard eight Operations — SIM-T20 (03 §7.3) x ECO-T09 (04 §5).
 */
import type { OperationDef } from "../types";

export const OPERATIONS: OperationDef[] = [
  { type: "Infiltrate", risk: "Low", basePct: 80, durationDays: 12, costIP: 10, cI: 0.10, cA: -0.12, cR: -0.08 },
  { type: "Media Blitz", risk: "Low", basePct: 80, durationDays: 6, costIP: 8, cI: 0.08, cA: -0.06, cR: -0.06 },
  { type: "Counter-Sweep", risk: "Medium", basePct: 65, durationDays: 10, costIP: 12, cI: 0.10, cA: -0.10, cR: 0.05 },
  { type: "Election Levers", risk: "Medium", basePct: 65, durationDays: 14, costIP: 25, cI: 0.12, cA: -0.12, cR: -0.08 },
  { type: "Financial Injection", risk: "Low", basePct: 80, durationDays: 8, costIP: 18, cI: 0.10, cA: -0.05, cR: -0.04 },
  { type: "Leverage Dossier", risk: "High", basePct: 50, durationDays: 20, costIP: 35, cI: 0.08, cA: -0.15, cR: -0.05 },
  { type: "Disinformation", risk: "Medium", basePct: 65, durationDays: 10, costIP: 20, cI: 0.10, cA: -0.10, cR: -0.05 },
  { type: "Extraction", risk: "High", basePct: 50, durationDays: 5, costIP: 12, cI: 0.05, cA: -0.15, cR: 0 },
];

export const OPERATION_BY_TYPE: ReadonlyMap<string, OperationDef> = new Map(
  OPERATIONS.map((o) => [o.type, o]),
);
