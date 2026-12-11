import { useEffect, useState } from "react";
import { EVENT } from "../data";

function diffParts(target: number, now: number) {
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1_000) % 60,
  };
}

export default function Countdown() {
  const target = new Date(EVENT.dateISO).getTime();
  const [parts, setParts] = useState(() => diffParts(target, Date.now()));

  useEffect(() => {
    const id = window.setInterval(() => setParts(diffParts(target, Date.now())), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  const cells = [
    { value: parts.days, label: "Hari" },
    { value: parts.hours, label: "Jam" },
    { value: parts.minutes, label: "Menit" },
    { value: parts.seconds, label: "Detik" },
  ];

  return (
    <div>
      <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-fg/40">
        Menuju gelombang
      </p>
      <div className="flex gap-2.5">
        {cells.map((cell) => (
          <div
            key={cell.label}
            className="w-[68px] rounded-xl border border-fg/10 bg-fg/[0.03] px-2 py-2.5 text-center sm:w-[76px]"
          >
            <p className="font-display text-xl font-bold tabular-nums text-accent sm:text-2xl">
              {String(cell.value).padStart(2, "0")}
            </p>
            <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-fg/40">
              {cell.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
