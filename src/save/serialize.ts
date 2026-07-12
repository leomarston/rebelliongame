/**
 * Save serialization — 15-architecture.md §4.
 * Canonical serialization: recursive JSON with object keys in sorted order
 * (a fixed canonical order; the hash has no cross-implementation
 * compatibility requirement). Checksum and simHash are fnv1a32 over the
 * canonical string.
 */
import { fnv1a32 } from "../core/rng";
import type { SimState } from "../core/types";

export const FORMAT_VERSION = 1;

export interface SaveFile {
  kind: "veil.save";
  formatVersion: number;
  gameVersion: string;
  checksum: number;
  sim: SimState;
}

/** Deterministic serialization: sorted keys, no whitespace variance. */
export function canonicalSerialize(value: unknown): string {
  if (value === null || typeof value === "number" || typeof value === "boolean") {
    return JSON.stringify(value);
  }
  if (typeof value === "string") return JSON.stringify(value);
  if (Array.isArray(value)) {
    return "[" + value.map(canonicalSerialize).join(",") + "]";
  }
  if (typeof value === "object") {
    const obj = value as Record<string, unknown>;
    const keys = Object.keys(obj).sort();
    return (
      "{" +
      keys
        .filter((k) => obj[k] !== undefined)
        .map((k) => JSON.stringify(k) + ":" + canonicalSerialize(obj[k]))
        .join(",") +
      "}"
    );
  }
  throw new Error(`unserializable value: ${typeof value}`);
}

/** The single state fingerprint (15 §3): fnv1a32 over the canonical sim block. */
export function simHash(sim: SimState): number {
  return fnv1a32(canonicalSerialize(sim));
}

export function writeSave(sim: SimState, gameVersion = "0.1.0"): string {
  const file: SaveFile = {
    kind: "veil.save",
    formatVersion: FORMAT_VERSION,
    gameVersion,
    checksum: 0,
    sim,
  };
  const withoutChecksum = canonicalSerialize(file);
  file.checksum = fnv1a32(withoutChecksum);
  return JSON.stringify(file);
}

export class SaveError extends Error {}

export function readSave(raw: string): SaveFile {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new SaveError("The archive refuses the page: not valid JSON.");
  }
  const file = parsed as SaveFile;
  if (file.kind !== "veil.save") throw new SaveError("Not a VEIL save.");
  if (file.formatVersion > FORMAT_VERSION) {
    throw new SaveError("This dossier was written by a later edition.");
  }
  const claimed = file.checksum;
  const verify = fnv1a32(canonicalSerialize({ ...file, checksum: 0 }));
  if (claimed !== verify) throw new SaveError("The archive refuses the page: checksum mismatch.");
  return file;
}
