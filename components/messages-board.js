"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

const MESSAGES = [
  {
    id: 1,
    name: "Ms. Faryal Tarpul",
    preview: "Please find attached the agenda for tomorrow's session.",
    time: "10:10 AM",
    online: true,
  },
  {
    id: 2,
    name: "Syed Murad Ali Shah",
    preview: "Budget documents for the FY 2025-26 have been uploaded.",
    time: "10:10 AM",
    online: true,
  },
  {
    id: 3,
    name: "Admin Assistant",
    preview: "Reminder: Committee meeting at 3:00 PM in Committee Room 2.",
    time: "10:10 AM",
    online: false,
  },
];

function initials(name) {
  return name
    .replace(/^(Ms\.|Mr\.|Mrs\.|Dr\.|Syed)\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export default function MessagesBoard() {
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return MESSAGES;

    return MESSAGES.filter(
      (message) =>
        message.name.toLowerCase().includes(needle) ||
        message.preview.toLowerCase().includes(needle),
    );
  }, [query]);

  return (
    <section className="flex min-h-0 flex-1 flex-col rounded-3xl border border-line bg-surface p-5">
      <h2 className="text-base font-semibold tracking-tight text-foreground">
        Messages Board
      </h2>

      <label className="mt-4 flex items-center gap-2.5 rounded-xl bg-[#f4f5f4] px-3 py-2.5">
        <Search size={15} strokeWidth={2} className="shrink-0 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search Messages"
          className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
        />
      </label>

      <ul className="scroll-slim mt-2 flex-1 divide-y divide-line overflow-y-auto lg:max-h-72">
        {visible.map((message) => (
          <li key={message.id}>
            <button
              type="button"
              className="flex w-full items-start gap-3 px-1 py-3.5 text-left transition-colors hover:bg-[#fafbfa]"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent">
                {initials(message.name)}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-foreground">
                  {message.name}
                </span>
                <span className="mt-0.5 block truncate text-xs italic text-muted">
                  {message.preview}
                </span>
              </span>

              <span className="flex shrink-0 flex-col items-end gap-2 pt-0.5">
                <span className="text-[11px] text-muted">{message.time}</span>
                <span
                  aria-label={message.online ? "Online" : "Offline"}
                  className={`size-2 rounded-full ${
                    message.online ? "bg-accent" : "bg-[#d5d8d5]"
                  }`}
                />
              </span>
            </button>
          </li>
        ))}

        {visible.length === 0 && (
          <li className="py-8 text-center text-sm text-muted">
            No messages match &ldquo;{query}&rdquo;.
          </li>
        )}
      </ul>
    </section>
  );
}
