import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const DEFAULT_PAGE_SIZE = 9;

/**
 * Slice a list into pages. The page resets to 1 whenever `resetKey` changes
 * (e.g. a search term or filter) or the list shrinks below the current page.
 */
export function usePagination<T>(items: T[], pageSize: number = DEFAULT_PAGE_SIZE, resetKey?: unknown) {
  const [page, setPage] = useState(1);
  const anchorRef = useRef<HTMLDivElement>(null);
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  useEffect(() => { setPage(1); }, [resetKey]);
  useEffect(() => { if (page > totalPages) setPage(totalPages); }, [page, totalPages]);

  const pageItems = useMemo(
    () => items.slice((page - 1) * pageSize, page * pageSize),
    [items, page, pageSize]
  );

  const goTo = (p: number) => {
    const next = Math.min(Math.max(1, p), totalPages);
    if (next === page) return;
    setPage(next);
    const el = anchorRef.current;
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return {
    page,
    totalPages,
    total,
    pageSize,
    pageItems,
    goTo,
    /** Attach to the element at the top of the list so page changes scroll back to it */
    anchorRef,
    /** Index offset of the first item on this page (for numbering / animation delays) */
    offset: (page - 1) * pageSize,
  };
}

function pageList(page: number, totalPages: number): (number | "…")[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const pages: (number | "…")[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  if (start > 2) pages.push("…");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < totalPages - 1) pages.push("…");
  pages.push(totalPages);
  return pages;
}

export function Pagination({
  page,
  totalPages,
  total,
  pageSize,
  onChange,
  label = "items",
  className = "",
}: {
  page: number;
  totalPages: number;
  total: number;
  pageSize: number;
  onChange: (page: number) => void;
  label?: string;
  className?: string;
}) {
  if (totalPages <= 1) return null;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  const btn = "h-10 min-w-10 px-3 rounded-xl text-sm font-semibold flex items-center justify-center transition-all";

  return (
    <nav aria-label="Pagination" className={`flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 ${className}`}>
      <p className="text-sm text-gray-500 order-2 sm:order-1">
        Showing <span className="font-semibold text-gray-800">{from}–{to}</span> of{" "}
        <span className="font-semibold text-gray-800">{total}</span> {label}
      </p>

      <div className="flex items-center gap-1.5 order-1 sm:order-2">
        <button
          type="button"
          onClick={() => onChange(page - 1)}
          disabled={page === 1}
          aria-label="Previous page"
          className={`${btn} bg-white border border-gray-200 text-gray-600 hover:border-[#0B5D3F] hover:text-[#0B5D3F] disabled:opacity-40 disabled:pointer-events-none`}
        >
          <ChevronLeft size={16} />
          <span className="hidden sm:inline ml-1">Prev</span>
        </button>

        {pageList(page, totalPages).map((p, i) =>
          p === "…" ? (
            <span key={`gap-${i}`} className="w-8 text-center text-gray-400 select-none">…</span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onChange(p)}
              aria-current={p === page ? "page" : undefined}
              aria-label={`Page ${p}`}
              className={`${btn} ${
                p === page
                  ? "bg-[#0B5D3F] text-white shadow-md shadow-[#0B5D3F]/20"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-[#0B5D3F] hover:text-[#0B5D3F]"
              }`}
            >
              {p}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => onChange(page + 1)}
          disabled={page === totalPages}
          aria-label="Next page"
          className={`${btn} bg-white border border-gray-200 text-gray-600 hover:border-[#0B5D3F] hover:text-[#0B5D3F] disabled:opacity-40 disabled:pointer-events-none`}
        >
          <span className="hidden sm:inline mr-1">Next</span>
          <ChevronRight size={16} />
        </button>
      </div>
    </nav>
  );
}
