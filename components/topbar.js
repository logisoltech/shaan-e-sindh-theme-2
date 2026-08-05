"use client";

import Image from "next/image";
import { useState } from "react";
import { Bell, ChevronDown } from "lucide-react";

const LANGUAGES = [
  { id: "sd", label: "سنڌي", urdu: true },
  { id: "ur", label: "اردو", urdu: true },
  { id: "en", label: "English", urdu: false },
];

function LanguageSwitcher() {
  const [current, setCurrent] = useState("en");

  return (
    <div className="flex items-center gap-4">
      {LANGUAGES.map((lang) => (
        <button
          key={lang.id}
          type="button"
          onClick={() => setCurrent(lang.id)}
          lang={lang.id}
          className={`text-sm transition-colors ${
            lang.urdu ? "font-urdu leading-loose" : ""
          } ${
            current === lang.id
              ? "font-medium text-foreground"
              : "text-muted hover:text-foreground"
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}

function ProfileCard() {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-3 rounded-2xl border border-line bg-surface p-2.5 text-left transition-colors hover:border-[#dfe2df] xl:w-72"
    >
      <span className="relative size-11 shrink-0 overflow-hidden rounded-full bg-[#eceeec]">
        <Image
          src="/syed-awais.png"
          alt="Syed Awais Qadir Shah"
          fill
          sizes="44px"
          className="object-cover object-top"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-foreground">
          Syed Awais Qadir Shah
        </span>
        <span className="block text-xs leading-snug text-muted">
          Speaker &ndash; Provincial Assembly Sindh
        </span>
      </span>
      <ChevronDown size={18} strokeWidth={1.75} className="shrink-0 text-muted" />
    </button>
  );
}

export default function Topbar() {
  return (
    <header className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
      <div className="flex flex-1 flex-col gap-5 sm:flex-row sm:items-center sm:justify-between xl:pr-8">
        <Image
          src="/logo-1.png"
          alt="Shaan-e-Sindh — Empowering Sindh, Digitally"
          width={393}
          height={89}
          priority
          className="h-11 w-auto sm:h-12"
        />

        <div className="flex items-center gap-5">
          <LanguageSwitcher />

          <button
            type="button"
            aria-label="Notifications, 1 unread"
            className="relative flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-[#f4f5f4]"
          >
            <Bell size={20} strokeWidth={1.75} />
            <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-danger text-[10px] font-semibold text-white">
              1
            </span>
          </button>
        </div>
      </div>

      <div className="xl:shrink-0">
        <ProfileCard />
      </div>
    </header>
  );
}
