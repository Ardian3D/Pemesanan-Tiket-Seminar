import { ArrowUpRight, Check } from "lucide-react";
import { TIERS, type Tier } from "../data";
import { formatIDR } from "../lib/store";
import Reveal from "./Reveal";

interface Props {
  onSelect: (tier: Tier) => void;
}

export default function Tickets({ onSelect }: Props) {
  return (
    <section id="tiket" className="relative scroll-mt-24 overflow-hidden border-b border-fg/5 py-20 lg:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-volt/[0.05] blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-volt" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                04 — Tiket
              </span>
              <span className="h-px w-10 bg-volt" />
            </div>
            <h2 className="mt-4 font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Pilih caramu ikut bergelombang.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-fg/45">
              E-tiket QR terbit instan setelah pembayaran. Tunjukkan di gate, langsung masuk.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.id} delay={i * 90}>
              <article
                className={`relative flex h-full flex-col rounded-3xl border p-7 ${
                  tier.featured
                    ? "border-volt bg-volt text-ink shadow-[0_30px_80px_-30px_rgba(217,255,0,0.45)]"
                    : "border-fg/10 bg-surface/70"
                }`}
              >
                {tier.badge && (
                  <span
                    className={`absolute -top-3 left-7 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] ${
                      tier.featured ? "bg-ink text-volt" : "bg-volt text-ink"
                    }`}
                  >
                    {tier.badge}
                  </span>
                )}

                <h3 className="font-display text-lg font-bold">{tier.name}</h3>
                <p className={`mt-1.5 text-sm ${tier.featured ? "text-ink/65" : "text-fg/45"}`}>
                  {tier.tagline}
                </p>

                <div className="mt-6 flex items-end gap-2.5">
                  <span className="font-display text-3xl font-black tracking-tight">
                    {formatIDR(tier.price)}
                  </span>
                  {tier.original && (
                    <span className="pb-1 text-sm line-through opacity-50">
                      {formatIDR(tier.original)}
                    </span>
                  )}
                </div>
                <p className={`mt-1 text-[11px] uppercase tracking-[0.14em] ${tier.featured ? "text-ink/50" : "text-fg/30"}`}>
                  per peserta · termasuk pajak
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5 text-sm leading-snug">
                      <Check
                        size={15}
                        strokeWidth={3}
                        className={`mt-0.5 shrink-0 ${tier.featured ? "text-ink" : "text-accent"}`}
                      />
                      <span className={tier.featured ? "text-ink/80" : "text-fg/65"}>{perk}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onSelect(tier)}
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 ${
                    tier.featured
                      ? "bg-ink text-white hover:text-volt"
                      : "bg-volt text-ink"
                  }`}
                >
                  Pilih {tier.name}
                  <ArrowUpRight size={15} strokeWidth={2.5} />
                </button>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-fg/30">
          Pakai kode <span className="font-semibold text-accent">WAVE10</span> untuk potongan 10% di
          checkout. Situs demo — tidak ada transaksi nyata.
        </p>
      </div>
    </section>
  );
}
