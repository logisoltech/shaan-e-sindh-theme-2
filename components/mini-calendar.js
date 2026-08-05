"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatMonthLabel, toDayKey } from "@/lib/format";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

/** Builds a Monday-first grid, padded with nulls for the leading blanks. */
function buildMonthGrid(year, month) {
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = Array.from({ length: firstWeekday }, () => null);
  for (let day = 1; day <= daysInMonth; day += 1) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);

  return cells;
}

export default function MiniCalendar({ year, month, todayKey }) {
  const [view, setView] = useState({ year, month });
  const [today, setToday] = useState(todayKey);

  // The page is prerendered, so the date baked into the HTML is only a
  // placeholder — realign to the visitor's own clock and timezone on mount.
  useEffect(() => {
    const now = new Date();
    const key = toDayKey(now.getFullYear(), now.getMonth(), now.getDate());
    if (key === todayKey) return;

    setToday(key);
    setView({ year: now.getFullYear(), month: now.getMonth() });
  }, [todayKey]);

  const shiftMonth = (direction) => {
    setView((prev) => {
      const next = new Date(prev.year, prev.month + direction, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const cells = buildMonthGrid(view.year, view.month);

  return (
    <section className="rounded-3xl border border-line bg-surface p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          {formatMonthLabel(view.year, view.month)}
        </h2>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => shiftMonth(-1)}
            className="flex size-7 items-center justify-center rounded-full text-muted transition-colors hover:bg-[#f2f4f2] hover:text-foreground"
          >
            <ChevronLeft size={16} strokeWidth={2} />
          </button>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => shiftMonth(1)}
            className="flex size-7 items-center justify-center rounded-full text-muted transition-colors hover:bg-[#f2f4f2] hover:text-foreground"
          >
            <ChevronRight size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center text-xs">
        {WEEKDAYS.map((label, i) => (
          <span
            key={label}
            className={`pb-2 font-medium ${i === 6 ? "text-danger" : "text-muted"}`}
          >
            {label}
          </span>
        ))}

        {cells.map((day, i) => {
          if (day === null) return <span key={`pad-${i}`} aria-hidden="true" />;

          const isSunday = i % 7 === 6;
          const isToday = toDayKey(view.year, view.month, day) === today;

          return (
            <span key={day} className="flex justify-center">
              <button
                type="button"
                className={`flex size-7 items-center justify-center rounded-full transition-colors ${
                  isToday
                    ? "bg-foreground font-semibold text-white"
                    : `${isSunday ? "text-danger" : "text-foreground"} hover:bg-[#f2f4f2]`
                }`}
              >
                {day}
              </button>
            </span>
          );
        })}
      </div>
    </section>
  );
}
