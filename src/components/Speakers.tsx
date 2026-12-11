import { useState } from "react";
import { ArrowUpRight, Quote, X } from "lucide-react";
import { EVENT, SPEAKERS, type Speaker } from "../data";
import { useDialog } from "../lib/useDialog";
import Reveal from "./Reveal";

function SpeakerDialog({ speaker, onClose }: { speaker: Speaker; onClose: () => void }) {
  useDialog(onClose);

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/75 px-4 py-6 backdrop-blur-sm sm:py-12"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="speaker-title"
        className="mx-auto w-full max-w-lg overflow-hidden rounded-3xl border border-fg/10 bg-surface shadow-2xl"
      >
        <div className="relative h-60 overflow-hidden sm:h-64">
          <img
            src={speaker.photo}
            alt={`Foto ${speaker.name}`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent" />
          <button
            onClick={onClose}
            aria-label="Tutup profil pembicara"
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/60"
          >
            <X size={16} />
          </button>
          <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-ink/70 font-display text-xs font-black text-volt backdrop-blur">
            {speaker.initials}
          </span>
          <div className="absolute bottom-4 left-5 right-5">
            <h2 id="speaker-title" className="font-display text-2xl font-black text-fg">
              {speaker.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-fg/60">{speaker.role}</p>
          </div>
        </div>

        <div className="p-6">
          <p className="flex items-start gap-2 text-sm font-semibold text-accent">
            <Quote size={16} className="mt-0.5 shrink-0" />
            {speaker.topic}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-fg/55">{speaker.bio}</p>
          <p className="mt-5 border-t border-fg/10 pt-4 text-xs leading-relaxed text-fg/35">
            Tampil di FUTUREWAVE 2026 — {EVENT.dateLabel}, {EVENT.venue}.
          </p>
          <div className="mt-3 flex items-center justify-between text-[10px] text-fg/25">
            <span>Foto: Unsplash</span>
            <span>FUTUREWAVE Speaker Series</span>
          </div>
          <button
            onClick={onClose}
            className="mt-5 w-full rounded-full bg-volt py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Speakers() {
  const [selected, setSelected] = useState<Speaker | null>(null);

  return (
    <section className="relative scroll-mt-24 overflow-hidden border-b border-fg/5 py-20 lg:py-28" id="pembicara">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-[var(--glow-b)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[var(--glow-c)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-accent" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                  02 — Pembicara
                </span>
              </div>
              <h2 className="mt-4 max-w-lg font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                Otak di balik gelombang.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-fg/45">
              Enam suara yang membangun karya dari nol — dan berani membagikan prosesnya.
              Klik kartu untuk lihat profil.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SPEAKERS.map((speaker, i) => (
            <Reveal key={speaker.name} delay={(i % 3) * 90}>
              <button
                onClick={() => setSelected(speaker)}
                className="group h-full w-full rounded-2xl border border-fg/10 bg-surface/60 p-4 text-left transition-all hover:-translate-y-1 hover:border-accent/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-fg/5">
                  <img
                    src={speaker.photo}
                    alt={`Foto ${speaker.name}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-ink/60 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
                    Speaker
                  </span>
                </div>

                <div className="px-1.5 pb-1 pt-4">
                  <h3 className="font-display text-lg font-bold">{speaker.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-fg/45">{speaker.role}</p>
                  <p className="mt-4 border-t border-fg/10 pt-3.5 text-sm font-medium text-accent/90">
                    “{speaker.topic}”
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-fg/25 transition-colors group-hover:text-accent">
                    Lihat profil
                    <ArrowUpRight size={12} />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && <SpeakerDialog speaker={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
