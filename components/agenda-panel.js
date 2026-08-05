"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock3,
  Cloud,
  Library,
  MessageSquareText,
  Scale,
  ScrollText,
  Users,
} from "lucide-react";
import { formatClock, formatDayStamp } from "@/lib/format";

const TABS = [
  { id: "previous", label: "Previous" },
  { id: "today", label: "Today" },
  { id: "upcoming", label: "Upcoming" },
];

const QUICK_ACTIONS = [
  { id: "papers", label: "Paper Laid", icon: ScrollText },
  { id: "messages", label: "Messages", icon: MessageSquareText },
  { id: "constitution", label: "Constitution", icon: Scale },
  { id: "library", label: "Digital Library", icon: Library },
];

function Tile({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-[#dfe2df] ${className}`}
    >
      {children}
    </div>
  );
}

function ClockTile({ initialTime, initialDate }) {
  const [clock, setClock] = useState({ time: initialTime, day: initialDate });

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setClock({ time: formatClock(now), day: formatDayStamp(now) });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <Tile className="flex items-center gap-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
        <Clock3 size={22} strokeWidth={1.75} />
      </span>
      <span>
        <span className="block text-lg font-semibold tracking-tight text-foreground">
          {clock.time}
        </span>
        <span className="block text-xs text-muted">{clock.day}</span>
      </span>
    </Tile>
  );
}

function WeatherTile() {
  return (
    <Tile className="flex items-center gap-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#f2f4f6] text-[#6b7280]">
        <Cloud size={22} strokeWidth={1.75} />
      </span>
      <span>
        <span className="block text-lg font-semibold tracking-tight text-foreground">
          30&deg;C
        </span>
        <span className="block text-xs text-muted">Cloudy</span>
      </span>
    </Tile>
  );
}

function AttendeesTile({ online, total }) {
  return (
    <Tile className="flex items-center gap-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#f2f4f6] text-foreground">
        <Users size={22} strokeWidth={1.75} />
      </span>
      <span>
        <span className="block text-lg font-semibold tracking-tight text-foreground">
          <span className="text-accent">{online}</span>/{total}
        </span>
        <span className="block text-xs text-muted">Total Attendees Online</span>
      </span>
    </Tile>
  );
}

function QuickAction({ action }) {
  const Icon = action.icon;

  return (
    <button
      type="button"
      className="group flex h-32 flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-surface transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_10px_24px_-16px_rgba(28,36,32,0.35)]"
    >
      <Icon
        size={28}
        strokeWidth={1.6}
        className="text-foreground transition-colors group-hover:text-accent"
      />
      <span className="text-sm font-medium text-foreground">{action.label}</span>
    </button>
  );
}

export default function AgendaPanel({ initialTime, initialDate }) {
  const [activeTab, setActiveTab] = useState("today");
  const index = TABS.findIndex((tab) => tab.id === activeTab);

  const step = (direction) => {
    const next = Math.min(Math.max(index + direction, 0), TABS.length - 1);
    setActiveTab(TABS[next].id);
  };

  return (
    <section className="rounded-3xl border border-line bg-surface-subtle p-5 sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Agenda
        </h2>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous agenda"
            disabled={index === 0}
            onClick={() => step(-1)}
            className="flex size-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-[#eceeec] hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft size={18} strokeWidth={2} />
          </button>

          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                activeTab === tab.id
                  ? "bg-foreground font-medium text-white"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}

          <button
            type="button"
            aria-label="Next agenda"
            disabled={index === TABS.length - 1}
            onClick={() => step(1)}
            className="flex size-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-[#eceeec] hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronRight size={18} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <ClockTile initialTime={initialTime} initialDate={initialDate} />
        <WeatherTile />
        <AttendeesTile online={100} total={130} />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {QUICK_ACTIONS.map((action) => (
          <QuickAction key={action.id} action={action} />
        ))}
      </div>
    </section>
  );
}
