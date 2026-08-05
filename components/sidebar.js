"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CalendarDays,
  House,
  Library,
  MessageSquareText,
  Scale,
  ScrollText,
  Settings,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Dashboard", icon: House },
  { id: "agenda", label: "Agenda & Sessions", icon: CalendarDays },
  { id: "papers", label: "Paper Laid", icon: ScrollText },
  { id: "messages", label: "Messages", icon: MessageSquareText },
  { id: "constitution", label: "Constitution", icon: Scale },
  { id: "library", label: "Digital Library", icon: Library },
];

function NavButton({ item, active, onSelect }) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      aria-label={item.label}
      aria-current={active ? "page" : undefined}
      className={`group relative flex size-11 items-center justify-center rounded-2xl transition-colors ${
        active
          ? "bg-[#eceeec] text-foreground"
          : "text-muted hover:bg-[#f4f5f4] hover:text-foreground"
      }`}
    >
      <Icon size={20} strokeWidth={1.75} />
      <span className="pointer-events-none absolute left-full z-20 ml-3 hidden whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 lg:block">
        {item.label}
      </span>
    </button>
  );
}

export default function Sidebar() {
  const [active, setActive] = useState("home");

  return (
    <aside className="flex shrink-0 items-center gap-3 border-line px-4 py-3 max-lg:sticky max-lg:top-0 max-lg:z-30 max-lg:border-b max-lg:bg-surface lg:w-28 lg:flex-col lg:gap-8 lg:border-b-0 lg:border-r lg:px-0 lg:py-7">
      <Image
        src="/provincial-assembly-of-sindh-seeklogo.png"
        alt="Provincial Assembly of Sindh"
        width={231}
        height={240}
        priority
        className="h-12 w-auto shrink-0 object-contain lg:h-21"
      />

      <nav className="flex flex-1 items-center gap-1 overflow-x-auto lg:flex-none lg:flex-col lg:gap-2 lg:overflow-visible">
        {NAV_ITEMS.map((item) => (
          <NavButton
            key={item.id}
            item={item}
            active={active === item.id}
            onSelect={setActive}
          />
        ))}
      </nav>

      <button
        type="button"
        aria-label="Settings"
        className="flex size-11 shrink-0 items-center justify-center rounded-2xl text-muted transition-colors hover:bg-[#f4f5f4] hover:text-foreground lg:mt-auto"
      >
        <Settings size={20} strokeWidth={1.75} />
      </button>
    </aside>
  );
}
