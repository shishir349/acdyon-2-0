"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type CarouselProps = {
  items: ReactNode[];
  /** Variant for dot/arrow color */
  variant?: "light" | "dark";
  className?: string;
};

/**
 * Sliding-track carousel: one card at a time on mobile, three on md+.
 * Each arrow click slides the track by one card; both ends rewind.
 */
export function Carousel({ items, variant = "light", className }: CarouselProps) {
  const total = items.length;
  const [page, setPage] = useState(0);

  const [visibleCount, setVisibleCount] = useState(1);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setVisibleCount(mq.matches ? 3 : 1);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const lastPage = Math.max(total - visibleCount, 0);
  const start = Math.min(page, lastPage); // resize can leave page past the end
  const paginate = (dir: number) => setPage((start + dir + lastPage + 1) % (lastPage + 1));

  const showControls = total > visibleCount;

  const accent = variant === "dark" ? "#D4AF37" : "#1E40FF";
  const dotInactive = variant === "dark" ? "bg-white/25" : "bg-slate-300 dark:bg-slate-600";
  const arrowBase = variant === "dark"
    ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700";

  return (
    <div className={cn("relative", className)}>
      {/* Carousel viewport */}
      <div className="overflow-hidden">
        <div
          className="flex gap-6 transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(calc(${-start} * (100% + 1.5rem) / ${visibleCount}))` }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              className="min-w-0 shrink-0"
              style={{ flexBasis: `calc((100% - ${(visibleCount - 1) * 1.5}rem) / ${visibleCount})` }}
              // off-screen cards must not take focus, or the browser scrolls the track out of line
              inert={i < start || i >= start + visibleCount}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Controls: arrows + dots */}
      {showControls && (
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="Previous"
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border transition-all",
                arrowBase
              )}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-sm font-medium tabular-nums" style={{ color: accent }}>
              {visibleCount > 1 ? `${start + 1}–${start + visibleCount}` : start + 1} / {total}
            </span>
            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="Next"
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border transition-all",
                arrowBase
              )}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* One dot per card; every card on screen is lit */}
          <div className="flex max-w-full flex-wrap justify-center gap-2" role="group" aria-label="Carousel position">
            {items.map((_, i) => {
              const active = i >= start && i < start + visibleCount;
              return (
                <button
                  key={i}
                  type="button"
                  aria-current={active}
                  aria-label={`Go to card ${i + 1}`}
                  onClick={() => setPage(Math.min(i, lastPage))}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    active ? "w-6" : "w-2",
                    active ? "" : dotInactive
                  )}
                  style={active ? { backgroundColor: accent } : undefined}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
