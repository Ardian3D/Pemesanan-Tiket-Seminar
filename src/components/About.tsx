import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const STATS = [
  { value: "1.500+", label: "peserta dari seluruh Indonesia" },
  { value: "24", label: "pembicara & praktisi" },
  { value: "3", label: "panggung paralel" },
  { value: "12", label: "jam energi tanpa henti" },
];

const PILLARS = [
  {
    title: "Talks yang jujur",
    body: "Bukan motivasi kosong. Pembicara berbagi proses, kegagalan, dan keputusan nyata di balik karya mereka.",
  },
  {
    title: "Workshop yang bisa dipakai",
    body: "Tiga kelas intim untuk desain, suara, dan film. Bawa pulang praktik yang langsung bisa dieksekusi.",
  },
  {
    title: "Malam yang bergerak",
    body: "Live set, visual mapping, dan ruang ketemu. Karena gelombang terbaik lahir dari percakapan.",
  },
];

export default function About() {
  return (
    <section id="tentang" className="relative scroll-mt-24 border-b border-fg/5 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-volt" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              01 — Tentang
            </span>
          </div>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <h2 className="max-w-xl font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-[2.9rem]">
              Bukan sekadar seminar.
              <span className="text-fg/40"> Ini ruang bertemu untuk generasi yang bergerak.</span>
            </h2>
            <div className="space-y-5 text-sm leading-relaxed text-fg/55 sm:text-base">
              <p>
                FUTUREWAVE 2026 mempertemukan kreator, engineer, desainer, dan pembangun
                komunitas dalam satu hari. Satu tiket membuka akses ke semua panggung,
                tiga workshop paralel, dan afterparty yang tidak dibuat setengah-setengah.
              </p>
              <p>
                Kami percaya acara terbaik bukan yang paling ramai, tapi yang membuat orang
                pulang dengan satu ide yang benar-benar dikerjakan.
              </p>
              <a
                href="#tiket"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-opacity hover:opacity-80"
              >
                Lihat pilihan tiket
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-fg/10 bg-fg/10 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-surface px-6 py-7">
                <p className="font-display text-3xl font-black text-accent lg:text-4xl">{stat.value}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-fg/45">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 90}>
              <div className="group h-full rounded-2xl border border-fg/10 bg-surface/60 p-6 transition-colors hover:border-accent/30">
                <span className="font-display text-xs font-bold tracking-[0.2em] text-accent/70">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{pillar.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-fg/50">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
