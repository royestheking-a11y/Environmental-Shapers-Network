import { useFirestoreData } from "../../lib/useFirestore";
import { getInitialStats, StatItem } from "../pages/admin/sections/StatsAdminView";
import { defaultGlobalRepsSettings, GlobalRepsSettings } from "../pages/admin/sections/GlobalRepsAdminView";

function compact(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(0) + "K";
  return n.toLocaleString();
}

/**
 * The one source for the tree, CO₂ and country figures quoted around the site.
 * Trees and CO₂: admin "Impact Stats". Countries: a country stat there if one exists,
 * otherwise "Active Nations" in the admin "Global Representatives" settings.
 *
 * Match on whole words: "International Awards" contains "nation".
 */
export function useImpactFigures() {
  const [statsRaw] = useFirestoreData<StatItem[]>("esn_stats_admin", getInitialStats());
  const [reps] = useFirestoreData<GlobalRepsSettings>("esn_global_representatives_settings", defaultGlobalRepsSettings);
  const stats = statsRaw && statsRaw.length > 0 ? statsRaw : getInitialStats();
  const isCountry = (label?: string) => /\b(country|countries|nations?)\b/i.test(label || "") && !/\breps?\b/i.test(label || "");

  const tree = stats.find((s) => /\btrees?\b/i.test(s.label || ""));
  const treeCount = Number(tree?.value) || 0;
  const treeSuffix = tree?.suffix ?? "+";
  const co2 = stats.find((s) => /co2|co₂|carbon/i.test(s.label || ""));
  const country = stats.find((s) => isCountry(s.label));
  const activeNations = (reps?.stats || defaultGlobalRepsSettings.stats).find((s) => isCountry(s.label))?.val;

  return {
    treeCount,
    /** e.g. "40K+" */
    trees: `${compact(treeCount)}${treeSuffix}`,
    /** e.g. "40,000+" */
    treesFull: `${treeCount.toLocaleString()}${treeSuffix}`,
    co2Full: (Number(co2?.value) || Math.round(treeCount * 0.0625)).toLocaleString(),
    countries: country ? `${country.value}${country.suffix ?? ""}` : activeNations || "12",
  };
}
