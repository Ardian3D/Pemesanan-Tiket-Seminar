import { useEffect, useState } from "react";
import { toDataURL } from "qrcode";
import { EVENT, TIERS } from "../data";
import { formatIDR, type Order } from "../lib/store";

interface Props {
  order: Order;
}

export default function ETicket({ order }: Props) {
  const tier = TIERS.find((t) => t.id === order.tierId) ?? TIERS[0];
  const [qr, setQr] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    const payload = [
      "FUTUREWAVE 2026",
      order.id,
      `${tier.name} x${order.qty}`,
      order.seats?.length ? `Kursi ${order.seats.join(",")}` : "",
      order.name,
    ]
      .filter(Boolean)
      .join(" | ");

    toDataURL(payload, {
      width: 480,
      margin: 1,
      errorCorrectionLevel: "M",
      color: { dark: "#09090b", light: "#ffffff" },
    })
      .then((url) => {
        if (alive) setQr(url);
      })
      .catch(() => {
        if (alive) setQr(null);
      });

    return () => {
      alive = false;
    };
  }, [order.id, order.name, order.qty, order.seats, tier.name]);

  return (
    <div id="print-ticket" className="overflow-hidden rounded-2xl bg-white text-ink shadow-2xl ring-1 ring-ink/10">
      <div className="flex items-center justify-between bg-ink px-5 py-4 text-white">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-volt font-display text-[10px] font-black text-ink">
            FW
          </span>
          <div>
            <p className="font-display text-xs font-bold tracking-[0.14em]">FUTUREWAVE 2026</p>
            <p className="mt-0.5 text-[9px] uppercase tracking-[0.22em] text-white/40">
              E-Tiket Resmi
            </p>
          </div>
        </div>
        <span className="rounded-full bg-volt px-3 py-1 text-[9px] font-black uppercase tracking-[0.14em] text-ink">
          {tier.name}
        </span>
      </div>

      <div className="grid gap-5 p-5 sm:grid-cols-[1fr_auto]">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.18em] text-ink/45">Nama peserta</p>
          <p className="mt-1 truncate font-display text-lg font-black">{order.name}</p>

          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-[11px]">
            <div>
              <dt className="text-ink/45">Kode pesanan</dt>
              <dd className="mt-0.5 font-mono text-xs font-semibold">{order.id}</dd>
            </div>
            <div>
              <dt className="text-ink/45">Jumlah</dt>
              <dd className="mt-0.5 font-semibold">{order.qty} tiket</dd>
            </div>
            <div>
              <dt className="text-ink/45">Tanggal</dt>
              <dd className="mt-0.5 font-semibold">{EVENT.dateLabel}</dd>
            </div>
            <div>
              <dt className="text-ink/45">Lokasi</dt>
              <dd className="mt-0.5 font-semibold">{EVENT.venue}</dd>
            </div>
          </dl>

          <p className="mt-4 text-[10px] text-ink/45">
            {EVENT.gate} · {EVENT.timeLabel} · Pintu dibuka 08.00 WIB
          </p>
          <p className="mt-1 text-[10px] text-ink/45">
            Kursi: {order.seats?.length ? order.seats.join(", ") : "—"}
          </p>
          <div className="barcode mt-4 h-8 w-40 text-ink/80" aria-hidden />
        </div>

        <div className="flex flex-col items-center justify-center gap-2 border-t border-dashed border-ink/20 pt-5 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
          {qr ? (
            <img
              src={qr}
              alt={`QR e-tiket ${order.id}`}
              width={144}
              height={144}
              className="h-36 w-36"
            />
          ) : (
            <div className="grid h-36 w-36 place-items-center rounded-lg bg-ink/5 text-[10px] uppercase tracking-wider text-ink/40">
              Membuat QR…
            </div>
          )}
          <p className="max-w-[150px] text-center text-[9px] leading-relaxed text-ink/45">
            Tunjukkan QR ini di meja registrasi.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 bg-ink/[0.03] px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink/45">
        <span>{order.checkedInAt ? "Status: Check-in" : "Status: Lunas"}</span>
        {order.promo && order.discount ? (
          <span>
            Promo {order.promo} · −{formatIDR(order.discount)}
          </span>
        ) : null}
        <span>Total: {formatIDR(order.total)}</span>
        <span>Metode: {order.payment}</span>
      </div>
    </div>
  );
}
