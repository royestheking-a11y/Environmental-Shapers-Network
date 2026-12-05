export interface FundraisingGoal {
  id: string;
  active: boolean;
  /** Short tag shown above the title, e.g. "Plantation Drive" */
  badge: string;
  title: string;
  description: string;
  /** lucide icon name used in the card and the unit grid, e.g. "TreePine" */
  iconName: string;
  /** Accent colour for this goal */
  color: string;
  /** Amount already raised, in BDT */
  raised: number;
  /** Target amount, in BDT */
  target: number;
  /** BDT needed for one unit of impact (one tree, one family …) */
  unitCost: number;
  /** Plural label for a unit, e.g. "trees", "families" */
  unitLabel: string;
  /** Optional photo shown at the top of the card */
  image?: string;
}

export const FUNDRAISING_GOALS_KEY = "esn_fundraising_goals";

export function getInitialFundraisingGoals(): FundraisingGoal[] {
  return [
    {
      id: "plantation-50k",
      active: true,
      badge: "Plantation Drive",
      title: "50,000 Trees for Bangladesh",
      description: "Every ৳10 plants and cares for one native sapling in climate-vulnerable districts until it survives its first monsoon.",
      iconName: "TreePine",
      color: "#2E7D32",
      raised: 366000,
      target: 500000,
      unitCost: 10,
      unitLabel: "trees",
      image: "https://images.unsplash.com/photo-1511497584788-876760111969?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    },
    {
      id: "winter-300",
      active: true,
      badge: "Winter Relief",
      title: "Winter Warmth for 300 Families",
      description: "৳1,000 gives one family a warm blanket (kombol) and winter clothes before the cold wave reaches northern Bangladesh.",
      iconName: "Snowflake",
      color: "#1565C0",
      raised: 200000,
      target: 300000,
      unitCost: 1000,
      unitLabel: "families",
    },
  ];
}

/** 366000 → "3,66,000" (South-Asian digit grouping) */
export function formatBDT(n: number): string {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.max(0, Math.round(n)));
}

/** 366000 → "3.66 lakh", 12000000 → "1.2 crore" */
export function toLakhWords(n: number): string {
  if (n >= 10000000) return `${+(n / 10000000).toFixed(2)} crore`;
  if (n >= 100000) return `${+(n / 100000).toFixed(2)} lakh`;
  if (n >= 1000) return `${+(n / 1000).toFixed(1)}k`;
  return `${n}`;
}
