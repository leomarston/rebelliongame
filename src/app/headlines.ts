/**
 * Headline mapper v0 — turns sim events into ticker lines. The full news
 * generator (09-news-feed.md: grammar, registers, 160+ templates) lands at M8;
 * this keeps the ticker alive until then.
 */
import { REGIONS } from "../content/data/regions";
import type { SimEvent } from "../core/types";

function name(e: SimEvent, key = "region"): string {
  const idx = e[key] as number | undefined;
  return idx ? (REGIONS[idx - 1]?.name ?? "") : "";
}

export function headlineFor(
  e: SimEvent,
  orgName: string,
): { text: string; tone: "neutral" | "good" | "bad" | "alert" } | null {
  void orgName; // the org is never named in print — that is the point
  switch (e.type) {
    case "ResistanceSpawned":
      return { text: `Pamphlets and closed-door meetings: unrest stirs in ${name(e)}.`, tone: "bad" };
    case "ResistanceTierChanged": {
      const to = e["to"] as number;
      if (to > (e["from"] as number)) {
        const label = to === 3 ? "an organized front" : to === 2 ? "a coordinated movement" : "an underground cell";
        return { text: `Dissent in ${name(e)} hardens into ${label}.`, tone: "bad" };
      }
      return { text: `Opposition networks in ${name(e)} fall quiet.`, tone: "good" };
    }
    case "ExposePublished":
      return { text: `${name(e)} press runs a special edition: "WHO REALLY DECIDES?"`, tone: "alert" };
    case "GroundworkConverted":
      return { text: `A discreet office opens in ${name(e)}. The plaque says consulting.`, tone: "good" };
    case "ElectionWindowOpened":
      return { text: `Campaign season opens in ${name(e)}.`, tone: "neutral" };
    case "ElectionResolved":
      return e["outcomeClass"] === "favorable"
        ? { text: `${name(e)} elects a government of pragmatists and friends of pragmatists.`, tone: "good" }
        : { text: `${name(e)} voters hand power to hardliners promising transparency.`, tone: "bad" };
    case "OperationResolved": {
      const outcome = e["outcome"] as string;
      if (outcome === "BOTCH") return { text: `Authorities in ${name(e)} detain unnamed foreign consultants.`, tone: "alert" };
      return null; // successes stay out of the papers by definition
    }
    case "LeakSprung":
      return { text: `An anonymous account publishes internal memos no one will confirm.`, tone: "alert" };
    case "OperativeDefected":
      return { text: `A valued associate stops answering. Their desk is cleared by morning.`, tone: "alert" };
    case "WindfallSpawned":
      return { text: `Opportunity surfaces in ${name(e)}.`, tone: "good" };
    case "FlashpointEscalated":
      return { text: `The situation in ${name(e)} deteriorates while the world scrolls past.`, tone: "bad" };
    case "RegionLiberated":
      return { text: `${name(e)} declares a "restoration of civic control". Crowds cheer in the squares.`, tone: "alert" };
    case "RegionCollapsed":
      return { text: `${name(e)} slides into open disorder. Borders close.`, tone: "alert" };
    case "MeridianFilesFormed":
      return { text: `Twelve newsrooms announce a joint investigation: THE MERIDIAN FILES.`, tone: "alert" };
    case "CommissionAletheiaConvened":
      return { text: `Commission Aletheia convenes. Its first act: subpoenas.`, tone: "alert" };
    case "WsiRecomputed":
      return null;
    default:
      return null;
  }
}
