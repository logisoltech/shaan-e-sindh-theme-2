import AgendaPanel from "@/components/agenda-panel";
import MessagesBoard from "@/components/messages-board";
import MiniCalendar from "@/components/mini-calendar";
import Sidebar from "@/components/sidebar";
import Topbar from "@/components/topbar";
import { formatClock, formatDayStamp, toDayKey } from "@/lib/format";

export default function Home() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  return (
    <div className="flex flex-1 flex-col bg-surface lg:flex-row">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col gap-6 p-5 sm:p-7 lg:p-8">
        <Topbar />

        <main className="grid flex-1 gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <AgendaPanel
            initialTime={formatClock(now)}
            initialDate={formatDayStamp(now)}
          />

          <div className="flex flex-col gap-6">
            <MiniCalendar
              year={year}
              month={month}
              todayKey={toDayKey(year, month, now.getDate())}
            />
            <MessagesBoard />
          </div>
        </main>

        <footer className="pt-2 text-center text-xs text-muted">
          Property of Provincial Assembly of Sindh.
        </footer>
      </div>
    </div>
  );
}
