import { Instagram, Mail, Youtube } from "lucide-react";
import { EVENT } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-fg/10">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-volt font-display text-sm font-black text-ink">
                FW
              </span>
              <span className="font-display text-sm font-bold tracking-wide">
                FUTUREWAVE<span className="text-accent">26</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-fg/40">
              Seminar kreatif, teknologi, dan budaya anak muda. {EVENT.dateLabel} — {EVENT.venue}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-fg/30">
                Navigasi
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-fg/55">
                <li><a href="#tentang" className="transition-colors hover:text-accent">Tentang</a></li>
                <li><a href="#pembicara" className="transition-colors hover:text-accent">Pembicara</a></li>
                <li><a href="#jadwal" className="transition-colors hover:text-accent">Jadwal</a></li>
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-fg/30">
                Peserta
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-fg/55">
                <li><a href="#tiket" className="transition-colors hover:text-accent">Beli Tiket</a></li>
                <li><a href="#cek-tiket" className="transition-colors hover:text-accent">Cek Tiket</a></li>
                <li><a href="#faq" className="transition-colors hover:text-accent">FAQ</a></li>
                <li><a href="mailto:halo@futurewave.id" className="transition-colors hover:text-accent">Kontak</a></li>
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-fg/30">
                Ikuti
              </p>
              <div className="mt-4 flex gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="grid h-10 w-10 place-items-center rounded-full border border-fg/10 text-fg/60 transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="grid h-10 w-10 place-items-center rounded-full border border-fg/10 text-fg/60 transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Youtube size={16} />
                </a>
                <a
                  href="mailto:halo@futurewave.id"
                  aria-label="Email"
                  className="grid h-10 w-10 place-items-center rounded-full border border-fg/10 text-fg/60 transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-fg/10 pt-6 text-xs text-fg/30 sm:flex-row sm:items-center">
          <p>© 2026 FUTUREWAVE. Dibuat untuk generasi yang bergerak.</p>
          <p>Demo UI — data peserta disimpan lokal di perangkatmu.</p>
        </div>
      </div>
    </footer>
  );
}
