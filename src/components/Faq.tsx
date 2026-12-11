import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "../data";
import Reveal from "./Reveal";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-volt" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              06 — FAQ
            </span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            Masih ragu?
            <br />
            <span className="text-fg/40">Ini jawabannya.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg/45">
            Kalau pertanyaanmu belum terjawab, sapa kami di{" "}
            <a href="mailto:halo@futurewave.id" className="text-accent underline-offset-4 hover:underline">
              halo@futurewave.id
            </a>
            .
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="divide-y divide-white/10 border-y border-fg/10">
            {FAQS.map((faq, i) => {
              const open = openIndex === i;
              return (
                <div key={faq.q}>
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="text-sm font-medium sm:text-base">{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-accent transition-transform duration-300 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      open ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden pr-8 text-sm leading-relaxed text-fg/50">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
