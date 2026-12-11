import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, Ticket, X } from "lucide-react";
import { useTheme } from "../lib/useTheme";

const LINKS = [
  { href: "#tentang", label: "Tentang" },
  { href: "#pembicara", label: "Pembicara" },
  { href: "#jadwal", label: "Jadwal" },
  { href: "#tiket", label: "Tiket" },
  { href: "#cek-tiket", label: "Cek Tiket" },
  { href: "#faq", label: "FAQ" },
];

interface Props {
  orderCount: number;
  onOpenOrders: () => void;
}

export default function Nav({ orderCount, onOpenOrders }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-fg/10 bg-page/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:h-20 lg:px-8">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-volt font-display text-sm font-black text-ink transition-transform group-hover:-rotate-6">
            FW
          </span>
          <span className="font-display text-sm font-bold tracking-wide">
            FUTUREWAVE<span className="text-accent">26</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigasi utama">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-fg/60 transition-colors hover:text-fg"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {orderCount > 0 && (
            <button
              onClick={onOpenOrders}
              className="inline-flex items-center gap-2 rounded-full border border-fg/15 px-4 py-2 text-sm text-fg/80 transition-colors hover:border-accent/60 hover:text-accent"
            >
              <Ticket size={15} />
              Pesanan Saya
              <span className="rounded-full bg-volt/15 px-1.5 py-0.5 text-[10px] font-bold text-accent">
                {orderCount}
              </span>
            </button>
          )}
          <button
            onClick={toggle}
            aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            title={theme === "dark" ? "Mode gelap" : "Mode terang"}
            className="grid h-10 w-10 place-items-center rounded-full border border-fg/15 text-fg/70 transition-colors hover:border-accent/60 hover:text-accent"
          >
            {theme === "dark" ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <a
            href="#tiket"
            className="inline-flex items-center gap-1.5 rounded-full bg-volt px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            Pesan Tiket
            <ArrowUpRight size={15} strokeWidth={2.5} />
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggle}
            aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            className="grid h-10 w-10 place-items-center rounded-lg border border-fg/15 text-fg/70"
          >
            {theme === "dark" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <button
            className="grid h-10 w-10 place-items-center rounded-lg border border-fg/15"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-fg/10 bg-page/95 px-5 pb-6 pt-2 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col" aria-label="Navigasi mobile">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-fg/5 py-3.5 text-sm text-fg/70"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            {orderCount > 0 && (
              <button
                onClick={() => {
                  setOpen(false);
                  onOpenOrders();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-fg/15 px-4 py-3 text-sm text-fg/80"
              >
                <Ticket size={15} />
                Pesanan Saya
                <span className="rounded-full bg-volt/15 px-1.5 py-0.5 text-[10px] font-bold text-accent">
                  {orderCount}
                </span>
              </button>
            )}
            <a
              href="#tiket"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-volt px-5 py-3 text-sm font-semibold text-ink"
            >
              Pesan Tiket
              <ArrowUpRight size={15} strokeWidth={2.5} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
