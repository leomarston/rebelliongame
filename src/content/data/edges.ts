/**
 * The spread graph of Orbis — 27 land borders, 18 sea routes, 9 air routes,
 * verbatim from docs/design/02-world-atlas.md §6.1/§6.2.
 * Edges are undirected; pressure is computed per direction (03 §5.1).
 */
import type { EdgeDef } from "../types";

const L = (a: string, b: string): EdgeDef => ({ a, b, type: "land" });
const S = (a: string, b: string, chokepoint?: EdgeDef["chokepoint"]): EdgeDef =>
  chokepoint ? { a, b, type: "sea", chokepoint } : { a, b, type: "sea" };
const A = (a: string, b: string, chokepoint?: EdgeDef["chokepoint"]): EdgeDef =>
  chokepoint ? { a, b, type: "air", chokepoint } : { a, b, type: "air" };

export const EDGES: EdgeDef[] = [
  // 27 land borders (atlas §6.1)
  L("ARL", "NOR"),
  L("ARL", "SOL"),
  L("ARL", "OST"),
  L("NOR", "OST"),
  L("SOL", "TIR"),
  L("VEL", "OST"),
  L("VEL", "TIR"),
  L("VEL", "DRA"),
  L("VEL", "TSI"),
  L("OST", "TIR"),
  L("TIR", "DRA"),
  L("DRA", "ASH"),
  L("DRA", "AWR"),
  L("QAS", "MEK"),
  L("QAS", "SON"),
  L("MEK", "ASH"),
  L("MEK", "AWR"),
  L("ASH", "AWR"),
  L("AWR", "CHA"),
  L("AWR", "TSI"),
  L("CHA", "TSI"),
  L("TSI", "MAY"),
  L("SON", "MBA"),
  L("SON", "ZER"),
  L("MBA", "ZER"),
  L("ZER", "KWA"),
  L("PAT", "COR"),
  // 18 sea routes (atlas §6.2)
  S("KES", "ARL"),
  S("KES", "NOR"),
  S("KES", "SOL"),
  S("SOL", "MEK"),
  S("SOL", "QAS"),
  S("SOL", "MBA"),
  S("SOL", "COR"),
  S("MBA", "COR"),
  S("PAT", "MAR"),
  S("AUS", "MAR"),
  S("OKA", "TSI"),
  S("OKA", "AUS"),
  S("MAY", "CHA"),
  S("KWA", "CHA"),
  S("MAY", "OKA", "Maylaru Straits"),
  S("MAY", "AUS", "Maylaru Straits"),
  S("QAS", "CHA", "Qassara Canal"),
  S("QAS", "MAY", "Qassara Canal"),
  // 9 air routes (atlas §6.2)
  A("ARL", "VEL"),
  A("MBA", "KWA"),
  A("MAR", "OKA"),
  A("KES", "QAS", "Kestrel Air Hub"),
  A("KES", "OKA", "Kestrel Air Hub"),
  A("KES", "COR", "Kestrel Air Hub"),
  A("KES", "AUS", "Kestrel Air Hub"),
  A("ARL", "CHA", "Kestrel Air Hub"),
  A("ARL", "OKA", "Kestrel Air Hub"),
];
