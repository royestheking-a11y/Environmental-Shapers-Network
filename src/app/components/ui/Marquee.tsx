import type { ReactNode } from "react";

/** Each half of the track must be wider than its container for the loop to be seamless. */
const MIN_ITEMS_PER_HALF = 8;

/**
 * Endless rolling row. Pauses on hover/focus; becomes a normal horizontal
 * scroller for visitors who prefer reduced motion (see .marquee in index.css).
 */
export function Marquee<T>({
  items,
  renderItem,
  itemClassName,
  secondsPerItem = 7,
}: {
  items: T[];
  /** `isCopy` is true for the repeated items: keep their links out of the tab order. */
  renderItem: (item: T, isCopy: boolean) => ReactNode;
  itemClassName: string;
  secondsPerItem?: number;
}) {
  if (items.length === 0) return null;
  const repeats = Math.ceil(MIN_ITEMS_PER_HALF / items.length);
  const half = Array.from({ length: repeats }, () => items).flat();
  const track = [...half, ...half];

  return (
    <div className="marquee">
      <div className="marquee-track" style={{ animationDuration: `${half.length * secondsPerItem}s` }}>
        {track.map((item, i) => {
          const isCopy = i >= items.length;
          return (
            <div key={i} aria-hidden={isCopy || undefined} className={`shrink-0 ${itemClassName} ${isCopy ? "marquee-copy" : ""}`}>
              {renderItem(item, isCopy)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Item width for rows that show 1 / 2 / 4 cards at a time (relative to the marquee, not the screen). */
export const FOUR_UP = "w-[85cqw] sm:w-[50cqw] lg:w-[25cqw] px-2.5";
