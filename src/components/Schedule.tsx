import { useState } from "react";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { EVENT, SCHEDULE } from "../data";
import Reveal from "./Reveal";

const STAGES = ["Semua", "Main Stage", "Studio 1–3", "Assembly Hall"] as const;
type Stage = (typeof STAGES)[number];

export default function Schedule() {
  const [stage, setStage] = useState<Stage>("Semua");
  const sessions = SCHEDULE.filter((session) => stage === "Semua" || session.stage === stage);

  return (
    <section id="jadwal" className="relative scroll-mt-24 border-b border-fg/5 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-volt" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                03 — Jadwal
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Satu hari.
              <br />
              Penuh gelombang.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg/45">
              Rangkaian sesi dari pagi sampai afterparty. Datang tepat waktu untuk keynote,
              tinggal sampai lighting terakhir.
            </p>

            <div className="mt-8 space-y-3.5 text-sm">
              <p className="flex items-center gap-3 text-fg/65">
                <CalendarDays size={16} className="text-accent" />
                {EVENT.dayLabel}, {EVENT.dateLabel}
              </p>
              <p className="flex items-center gap-3 text-fg/65">
                <Clock size={16} className="text-accent" />
                {EVENT.timeLabel}
              </p>
              <p className="flex items-center gap-3 text-fg/65">
                <MapPin size={16} className="text-accent" />
                {EVENT.venue}
              </p>
            </div>

            <a
              href={`https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                "FUTUREWAVE 2026",
              )}&dates=20261213T020000Z/20261213T150000Z&location=${encodeURIComponent(
                EVENT.venue,
              )}&details=${encodeURIComponent("Seminar kreatif, teknologi, dan budaya FUTUREWAVE 2026.")}`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-fg/15 px-5 py-3 text-sm text-fg/75 transition-colors hover:border-accent/50 hover:text-accent"
            >
              <CalendarDays size={15} />
              Tambah ke Kalender
            </a>
          </div>
        </Reveal>

        <div>
          <div className="mb-6 flex flex-wrap gap-2">
            {STAGES.map((option) => (
              <button
                key={option}
                onClick={() => setStage(option)}
                aria-pressed={stage === option}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  stage === option
                    ? "bg-volt text-ink"
                    : "border border-fg/15 text-fg/50 hover:border-fg/35 hover:text-fg"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          {sessions.length === 0 && (
            <p className="py-10 text-sm text-fg/35">Belum ada sesi di panggung ini.</p>
          )}
          {sessions.map((session, i) => (
            <Reveal key={`${session.time}-${session.title}`} delay={Math.min(i * 60, 240)}>
              <div className="group grid gap-3 border-b border-fg/10 py-6 first:pt-0 sm:grid-cols-[88px_1fr] sm:gap-6">
                <div>
                  <p className="font-display text-sm font-bold tabular-nums text-accent">
                    {session.time}
                  </p>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-base font-bold sm:text-lg">{session.title}</h3>
                    <span className="rounded-full border border-fg/10 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-fg/40">
                      {session.kind}
                    </span>
                  </div>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-fg/45">{session.desc}</p>
                  <p className="mt-2.5 text-xs text-fg/30">
                    {session.speaker} · {session.stage}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
