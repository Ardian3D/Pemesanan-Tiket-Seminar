import { useState } from "react";
import { ArrowLeft, Printer, Search, X } from "lucide-react";
import { TIERS } from "../data";
import { formatIDR, type Order } from "../lib/store";
import { useDialog } from "../lib/useDialog";
import ETicket from "./ETicket";

interface Props {
  orders: Order[];
  onClose: () => void;
}

export default function OrdersModal({ orders, onClose }: Props) {
  useDialog(onClose);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Order | null>(null);

  const normalized = query.trim().toLowerCase();
  const visible = normalized
    ? orders.filter((order) =>
        [order.id, order.name, order.email].some((value) =>
          value.toLowerCase().includes(normalized),
        ),
      )
    : orders;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/75 px-4 py-6 backdrop-blur-sm sm:py-12"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="mx-auto w-full max-w-xl">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {selected && (
              <button
                onClick={() => setSelected(null)}
                aria-label="Kembali ke daftar pesanan"
                className="grid h-9 w-9 place-items-center rounded-full border border-fg/15 text-fg/60 transition-colors hover:text-fg"
              >
                <ArrowLeft size={16} />
              </button>
            )}
            <h2
              id="orders-title"
              className="font-display text-sm font-bold tracking-[0.12em] text-fg/80"
            >
              {selected ? "E-TIKET" : "PESANAN SAYA"}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup pesanan"
            className="grid h-9 w-9 place-items-center rounded-full border border-fg/15 text-fg/60 transition-colors hover:text-fg"
          >
            <X size={16} />
          </button>
        </div>

        {selected ? (
          <>
            <ETicket order={selected} />
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-full border border-fg/15 bg-surface px-5 py-2.5 text-xs font-semibold text-fg/80 transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Printer size={14} />
                Cetak / Simpan PDF
              </button>
            </div>
          </>
        ) : (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="orders-title"
            className="rounded-3xl border border-fg/10 bg-surface p-4 sm:p-5"
          >
            <label className="relative block">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-fg/30"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari kode pesanan, nama, atau email…"
                aria-label="Cari pesanan"
                className="w-full rounded-xl border border-fg/10 bg-page py-3 pl-10 pr-4 text-sm text-fg placeholder:text-fg/25 outline-none focus:border-accent/60"
              />
            </label>

            <div className="mt-4 max-h-[55vh] space-y-2.5 overflow-y-auto pr-1">
              {visible.length === 0 && (
                <p className="py-8 text-center text-sm text-fg/35">
                  Tidak ada pesanan yang cocok.
                </p>
              )}
              {visible.map((order) => {
                const tier = TIERS.find((t) => t.id === order.tierId);
                return (
                  <button
                    key={order.id}
                    onClick={() => setSelected(order)}
                    className="w-full rounded-2xl border border-fg/10 bg-page p-4 text-left transition-colors hover:border-accent/40"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-bold text-accent">{order.id}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] ${
                          order.checkedInAt ? "bg-fg/10 text-fg/50" : "bg-volt/10 text-accent"
                        }`}
                      >
                        {order.checkedInAt ? "Check-in" : "Lunas"}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-semibold">{order.name}</p>
                    <p className="mt-0.5 text-xs text-fg/40">
                      {tier?.name ?? order.tierId} · {order.qty} tiket
                      {order.seats?.length ? ` · Kursi ${order.seats.join(", ")}` : ""}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-fg/30">
                      <span>
                        {new Date(order.createdAt).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      <span className="font-semibold text-fg/55">
                        {formatIDR(order.total)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 border-t border-fg/10 pt-3 text-[10px] leading-relaxed text-fg/25">
              Data pesanan disimpan lokal di perangkat ini untuk keperluan demo.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
