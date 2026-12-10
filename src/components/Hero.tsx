import { ArrowRight, Play, Sparkles } from "lucide-react";
import Countdown from "./Countdown";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 lg:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-volt/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[var(--glow-b)] blur-[100px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-[var(--glow-c)] blur-[110px]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10 lg:px-8 lg:pb-28">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-volt/[0.07] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            <Sparkles size={13} />
            13 Desember 2026 · Jakarta
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.4rem,6.2vw,4.6rem)] font-black leading-[1.02] tracking-tight">
            Masa depan
            <br />
            <span className="text-accent">bersuara.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-fg/55 sm:text-lg">
            Seminar kreatif, teknologi, dan budaya anak muda paling berani di Jakarta.
            Satu hari, tiga panggung, dan generasi yang menolak diam.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#tiket"
              className="group inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              Amankan Tiketmu
              <ArrowRight size={16} strokeWidth={2.5} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#pembicara"
              className="inline-flex items-center gap-2 rounded-full border border-fg/15 px-6 py-3.5 text-sm font-medium text-fg/80 transition-colors hover:border-fg/35 hover:text-fg"
            >
              <Play size={15} fill="currentColor" />
              Lihat Pembicara
            </a>
          </div>

          <div className="mt-10">
            <Countdown />
          </div>
        </div>

        {/* Kartu tiket sengaja selalu gelap, seperti tiket fisik. */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-8 rounded-full bg-volt/10 blur-3xl" />
          <div className="relative rotate-[2.5deg] rounded-3xl border border-white/10 bg-[#121214] p-6 text-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] transition-transform duration-500 hover:rotate-0 sm:p-7">
            <div className="flex items-center justify-between">
              <span className="font-display text-xs font-bold tracking-[0.2em] text-white/50">
                E-TICKET PREVIEW
              </span>
              <span className="rounded-full bg-volt px-3 py-1 text-[10px] font-black uppercase tracking-wider text-ink">
                Early Bird
              </span>
            </div>

            <p className="mt-6 font-display text-2xl font-black leading-tight sm:text-3xl">
              FUTUREWAVE
              <span className="text-volt"> 2026</span>
            </p>
            <p className="mt-1 text-sm text-white/45">Seminar kreatif × teknologi × budaya</p>

            <div className="relative my-6 border-t border-dashed border-white/15">
              <span className="absolute -left-[34px] top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-white/10 bg-[#121214]" />
              <span className="absolute -right-[34px] top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-white/10 bg-[#121214]" />
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div>
                <p className="text-white/35">Tanggal</p>
                <p className="mt-0.5 font-semibold">13.12.2026</p>
              </div>
              <div>
                <p className="text-white/35">Gerbang</p>
                <p className="mt-0.5 font-semibold">GATE A</p>
              </div>
              <div>
                <p className="text-white/35">Zona</p>
                <p className="mt-0.5 font-semibold">MAIN HALL</p>
              </div>
            </div>

            <div className="mt-6 flex items-end justify-between gap-4">
              <div className="barcode h-14 flex-1 text-white/80" aria-hidden />
              <p className="font-display text-sm font-bold tracking-[0.3em] text-white/40">FW26</p>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-3 rotate-[-4deg] rounded-xl border border-white/10 bg-ink px-4 py-2.5 shadow-xl sm:-left-6">
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">Mulai dari</p>
            <p className="font-display text-lg font-bold text-volt">Rp149.000</p>
          </div>
        </div>
      </div>
    </section>
  );
}
