import { useState } from "react";
import { BadgeCheck, CheckCircle2, ScanLine, Search, ShieldX } from "lucide-react";
import { TIERS } from "../data";
import { formatIDR, type Order } from "../lib/store";
import Reveal from "./Reveal";

type Result = { kind: "valid"; order: Order } | { kind: "invalid"; code: string } | null;

interface Props {
  orders: Order[];
  onCheckIn: (order: Order) => void;
}

export default function GateCheck({ orders, onCheckIn }: Props) {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<Result>(null);

  function check(event: React.FormEvent) {
    event.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (!normalized) return;
    const found = orders.find((order) => order.id.toUpperCase() === normalized);
    setResult(found ? { kind: "valid", order: found } : { kind: "invalid", code: normalized });
  }

  function checkIn(order: Order) {
    const updated = { ...order, checkedInAt: new Date().toISOString() };
    onCheckIn(updated);
    setResult({ kind: "valid", order: updated });
  }

  const tier =
    result?.kind === "valid" ? TIERS.find((t) => t.id === result.order.tierId) : null;

  return (
    <section id="cek-tiket" className="scroll-mt-24 border-b border-fg/5 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-volt" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              05 — Cek Tiket
            </span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            Validasi tiket
            <br />
            <span className="text-fg/40">sebelum masuk gate.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg/45">
            Masukkan kode pesanan untuk memeriksa status tiket. Petugas gate juga bisa
            menandai check-in langsung dari panel ini.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-fg/50">
            <li className="flex gap-3">
              <span className="font-display text-xs font-bold text-accent">01</span>
              Masukkan kode e-tiket (format FW26-XXXXXX).
            </li>
            <li className="flex gap-3">
              <span className="font-display text-xs font-bold text-accent">02</span>
              Sistem mencocokkan dengan pesanan di perangkat.
            </li>
            <li className="flex gap-3">
              <span className="font-display text-xs font-bold text-accent">03</span>
              Tandai check-in agar status tiket terupdate.
            </li>
          </ul>
          <p className="mt-6 text-[11px] leading-relaxed text-fg/25">
            Demo — tidak terhubung ke server atau payment gateway. Simulasi validasi gate.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-3xl border border-fg/10 bg-surface p-5 sm:p-6">
            <form onSubmit={check} className="flex flex-col gap-2.5 sm:flex-row">
              <label className="relative flex-1">
                <ScanLine
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-fg/30"
                />
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="FW26-XXXXXX"
                  aria-label="Kode pesanan"
                  className="w-full rounded-xl border border-fg/10 bg-page py-3.5 pl-10 pr-4 font-mono text-sm uppercase tracking-wider text-fg placeholder:normal-case placeholder:tracking-normal placeholder:text-fg/25 outline-none focus:border-accent/60"
                />
              </label>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-volt px-5 py-3.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                <Search size={15} />
                Cek Tiket
              </button>
            </form>

            {orders[0] && (
              <button
                type="button"
                onClick={() => setCode(orders[0].id)}
                className="mt-2.5 text-[11px] text-fg/35 transition-colors hover:text-accent"
              >
                Gunakan kode terakhir: <span className="font-mono">{orders[0].id}</span>
              </button>
            )}

            {result?.kind === "valid" && (
              <div className="mt-5 rounded-2xl border border-accent/30 bg-volt/[0.05] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={20} className="shrink-0 text-accent" />
                    <div>
                      <p className="text-sm font-bold">Tiket valid</p>
                      <p className="text-[11px] text-fg/40">{result.order.id}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-volt px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-ink">
                    {result.order.checkedInAt ? "Checked-in" : "Lunas"}
                  </span>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-fg/35">Nama</dt>
                    <dd className="mt-0.5 truncate font-semibold">{result.order.name}</dd>
                  </div>
                  <div>
                    <dt className="text-fg/35">Tiket</dt>
                    <dd className="mt-0.5 font-semibold">
                      {tier?.name} × {result.order.qty}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-fg/35">Kursi</dt>
                    <dd className="mt-0.5 font-semibold">
                      {result.order.seats?.join(", ") || "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-fg/35">Total</dt>
                    <dd className="mt-0.5 font-semibold">{formatIDR(result.order.total)}</dd>
                  </div>
                </dl>

                {result.order.checkedInAt ? (
                  <p className="mt-4 flex items-center gap-2 rounded-lg bg-fg/[0.04] px-3 py-2 text-[11px] text-fg/45">
                    <BadgeCheck size={14} className="shrink-0 text-accent" />
                    Sudah check-in pada{" "}
                    {new Date(result.order.checkedInAt).toLocaleString("id-ID", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => checkIn(result.order)}
                    className="mt-4 w-full rounded-full bg-volt py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
                  >
                    Tandai Check-in
                  </button>
                )}
              </div>
            )}

            {result?.kind === "invalid" && (
              <div className="mt-5 rounded-2xl border border-red-400/25 bg-red-400/[0.05] p-5">
                <div className="flex items-center gap-2.5">
                  <ShieldX size={20} className="shrink-0 text-red-400" />
                  <div>
                    <p className="text-sm font-bold text-red-300">Kode tidak ditemukan</p>
                    <p className="text-[11px] text-fg/40">
                      Tidak ada pesanan dengan kode {result.code}.
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-fg/35">
                  Periksa kembali e-tiket kamu. Untuk demo, validasi hanya mencakup pesanan yang
                  tersimpan di perangkat ini.
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
