import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Armchair,
  Check,
  CheckCircle2,
  Landmark,
  Loader2,
  Minus,
  Plus,
  Printer,
  QrCode,
  ShieldCheck,
  Tag,
  Wallet,
  X,
} from "lucide-react";
import { HALL_COLS, HALL_ROWS, PRESOLD_SEATS, type Tier } from "../data";
import { formatIDR, makeOrderId, takenSeats, type Order } from "../lib/store";
import ETicket from "./ETicket";

const PAYMENTS = [
  { id: "qris", label: "QRIS", desc: "Scan lewat m-banking atau e-wallet", icon: QrCode },
  { id: "bank", label: "Transfer Bank", desc: "Virtual account BCA / Mandiri / BNI", icon: Landmark },
  { id: "ewallet", label: "E-Wallet", desc: "GoPay / OVO / DANA / ShopeePay", icon: Wallet },
] as const;

type PaymentId = (typeof PAYMENTS)[number]["id"];
type FieldErrors = Partial<Record<"name" | "email" | "phone" | "agree", string>>;

const INPUT_CLS =
  "w-full rounded-xl border border-fg/10 bg-page px-4 py-3 text-sm text-fg placeholder:text-fg/25 outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/15";

const STEPS = ["Data", "Kursi", "Bayar", "E-Tiket"];

interface Props {
  tier: Tier;
  onClose: () => void;
  onComplete: (order: Order) => void;
}

export default function Checkout({ tier, onClose, onComplete }: Props) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [qty, setQty] = useState(1);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [seats, setSeats] = useState<string[]>([]);
  const [seatError, setSeatError] = useState<string | null>(null);
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [payment, setPayment] = useState<PaymentId>("qris");
  const [processing, setProcessing] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const timer = useRef<number | null>(null);

  const sold = useMemo(() => {
    const set = takenSeats();
    for (const seat of PRESOLD_SEATS) set.add(seat);
    return set;
  }, []);

  const subtotal = tier.price * qty;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !processing) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, processing]);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  // Jaga jumlah kursi tetap sinkron saat qty diubah di langkah pertama.
  useEffect(() => {
    setSeats((prev) => prev.slice(0, qty));
  }, [qty]);

  function validate(): boolean {
    const next: FieldErrors = {};
    if (name.trim().length < 3) next.name = "Nama minimal 3 karakter.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Format email belum benar.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 15) {
      next.phone = "Nomor HP 9–15 digit angka.";
    }
    if (!agreed) next.agree = "Centang persetujuan untuk melanjutkan.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function submitDetails(event: React.FormEvent) {
    event.preventDefault();
    if (validate()) setStep(2);
  }

  function toggleSeat(id: string) {
    setSeatError(null);
    setSeats((prev) => {
      if (prev.includes(id)) return prev.filter((seat) => seat !== id);
      if (prev.length >= qty) {
        setSeatError(`Kamu hanya perlu ${qty} kursi. Hapus salah satu dulu.`);
        return prev;
      }
      return [...prev, id];
    });
  }

  function autoPick() {
    const picked: string[] = [];
    for (const row of HALL_ROWS) {
      for (let col = 1; col <= HALL_COLS && picked.length < qty; col++) {
        const id = `${row}${col}`;
        if (!sold.has(id)) picked.push(id);
      }
      if (picked.length === qty) break;
    }
    setSeats(picked);
    setSeatError(null);
  }

  function applyPromo() {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === "WAVE10") {
      setPromoApplied("WAVE10");
      setPromoError(null);
      setPromoInput("");
    } else {
      setPromoApplied(null);
      setPromoError("Kode tidak valid. Coba WAVE10.");
    }
  }

  function pay() {
    if (processing) return;
    setProcessing(true);
    timer.current = window.setTimeout(() => {
      const created: Order = {
        id: makeOrderId(),
        tierId: tier.id,
        qty,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        payment: PAYMENTS.find((p) => p.id === payment)?.label ?? "QRIS",
        seats,
        promo: promoApplied ?? undefined,
        discount,
        total,
        createdAt: new Date().toISOString(),
      };
      setOrder(created);
      onComplete(created);
      setProcessing(false);
      setStep(4);
    }, 1200);
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/75 px-4 py-6 backdrop-blur-sm sm:py-10"
      onClick={(event) => {
        if (event.target === event.currentTarget && !processing) onClose();
      }}
    >
      <div className="mx-auto w-full max-w-xl">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-title"
          className="overflow-hidden rounded-3xl border border-fg/10 bg-surface shadow-2xl"
        >
          <div className="flex items-center justify-between gap-4 border-b border-fg/10 px-5 py-4 sm:px-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-fg/35">
                Checkout
              </p>
              <h2 id="checkout-title" className="mt-0.5 font-display text-lg font-bold">
                {tier.name}
                <span className="ml-2 text-sm font-medium text-accent">{formatIDR(tier.price)}</span>
                <span className="text-xs font-normal text-fg/35"> / tiket</span>
              </h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Tutup checkout"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-fg/15 text-fg/60 transition-colors hover:text-fg"
            >
              <X size={16} />
            </button>
          </div>

          <div className="border-b border-fg/10 px-5 py-3 sm:px-6">
            <ol className="flex items-center gap-1.5">
              {STEPS.map((label, index) => {
                const number = index + 1;
                const active = step === number;
                const done = step > number;
                return (
                  <li key={label} className="flex flex-1 items-center gap-1.5">
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                        done
                          ? "bg-volt/15 text-accent"
                          : active
                            ? "bg-volt text-ink"
                            : "border border-fg/15 text-fg/35"
                      }`}
                    >
                      {done ? <Check size={11} strokeWidth={3} /> : number}
                    </span>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.06em] sm:tracking-[0.1em] ${
                        active ? "text-fg" : done ? "text-accent/80" : "text-fg/30"
                      }`}
                    >
                      {label}
                    </span>
                    {index < STEPS.length - 1 && (
                      <span className="h-px min-w-2 flex-1 bg-fg/10" />
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="max-h-[72vh] overflow-y-auto px-5 py-5 sm:px-6">
            {step === 1 && (
              <form onSubmit={submitDetails} noValidate className="space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-fg/45">
                    Nama lengkap
                  </span>
                  <input
                    className={INPUT_CLS}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Sesuai KTP / identitas"
                    autoComplete="name"
                    autoFocus
                  />
                  {errors.name && <span className="mt-1.5 block text-xs text-red-400">{errors.name}</span>}
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-fg/45">
                      Email
                    </span>
                    <input
                      className={INPUT_CLS}
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      autoComplete="email"
                    />
                    {errors.email && (
                      <span className="mt-1.5 block text-xs text-red-400">{errors.email}</span>
                    )}
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-fg/45">
                      No. WhatsApp
                    </span>
                    <input
                      className={INPUT_CLS}
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="08xxxxxxxxxx"
                      autoComplete="tel"
                    />
                    {errors.phone && (
                      <span className="mt-1.5 block text-xs text-red-400">{errors.phone}</span>
                    )}
                  </label>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-fg/10 bg-page px-4 py-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-fg/45">
                      Jumlah tiket
                    </p>
                    <p className="mt-0.5 text-xs text-fg/30">Maks. 5 tiket per transaksi</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      disabled={qty <= 1}
                      aria-label="Kurangi jumlah tiket"
                      className="grid h-8 w-8 place-items-center rounded-full border border-fg/15 text-fg/70 transition-colors hover:text-fg disabled:opacity-30"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-5 text-center font-display text-sm font-bold tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(5, q + 1))}
                      disabled={qty >= 5}
                      aria-label="Tambah jumlah tiket"
                      className="grid h-8 w-8 place-items-center rounded-full border border-fg/15 text-fg/70 transition-colors hover:text-fg disabled:opacity-30"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>

                <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-fg/45">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-volt"
                  />
                  <span>
                    Saya setuju dengan syarat & ketentuan serta kebijakan privasi FUTUREWAVE 2026.
                  </span>
                </label>
                {errors.agree && <p className="-mt-2 text-xs text-red-400">{errors.agree}</p>}

                <div className="sticky bottom-0 z-10 -mx-5 flex items-center justify-between gap-4 border-t border-fg/10 bg-surface px-5 pb-1 pt-4 sm:-mx-6 sm:px-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-fg/35">Total</p>
                    <p className="font-display text-lg font-black text-accent">{formatIDR(total)}</p>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-volt px-5 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
                  >
                    Pilih Kursi
                    <ArrowRight size={15} strokeWidth={2.5} />
                  </button>
                </div>
              </form>
            )}

            {step === 2 && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-fg/45">
                    <Armchair size={14} className="text-accent" />
                    Pilih {qty} kursi ·{" "}
                    <span className="font-semibold text-accent">
                      {seats.length}/{qty}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={autoPick}
                    className="text-xs font-semibold text-accent transition-opacity hover:opacity-80"
                  >
                    Pilih otomatis
                  </button>
                </div>

                <div className="mt-3 rounded-2xl border border-fg/10 bg-page p-3 sm:p-4">
                  <p className="mb-3 text-center text-[9px] font-semibold uppercase tracking-[0.3em] text-fg/25">
                    — Panggung —
                  </p>
                  <div className="flex flex-col items-center gap-1.5">
                    {HALL_ROWS.map((row) => (
                      <div key={row} className="flex items-center gap-1 sm:gap-1.5">
                        <span className="w-4 shrink-0 text-center font-mono text-[10px] text-fg/30">
                          {row}
                        </span>
                        {Array.from({ length: HALL_COLS }, (_, index) => {
                          const id = `${row}${index + 1}`;
                          const isSold = sold.has(id);
                          const isSelected = seats.includes(id);
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => toggleSeat(id)}
                              disabled={isSold}
                              aria-label={`Kursi ${id}${isSold ? " (terjual)" : ""}`}
                              aria-pressed={isSelected}
                              className={`h-6 w-6 shrink-0 rounded text-[9px] font-semibold transition-colors sm:h-7 sm:w-7 sm:text-[10px] ${
                                index === 5 ? "ml-2 sm:ml-3" : ""
                              } ${
                                isSold
                                  ? "cursor-not-allowed bg-fg/5 text-fg/15"
                                  : isSelected
                                    ? "bg-volt text-ink"
                                    : "border border-fg/15 text-fg/40 hover:border-accent/60 hover:text-accent"
                              }`}
                            >
                              {index + 1}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[10px] text-fg/35">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-sm border border-fg/20" /> Tersedia
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-sm bg-volt" /> Dipilih
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-sm bg-fg/10" /> Terjual
                    </span>
                  </div>
                </div>

                <p className="mt-2.5 text-xs text-fg/40">
                  {seats.length > 0 ? `Kursi: ${seats.join(", ")}` : "Belum ada kursi dipilih."}
                </p>
                {seatError && <p className="mt-1 text-xs text-red-400">{seatError}</p>}

                <div className="sticky bottom-0 z-10 -mx-5 mt-4 flex items-center justify-between gap-3 border-t border-fg/10 bg-surface px-5 pb-1 pt-4 sm:-mx-6 sm:px-6">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 text-sm text-fg/50 transition-colors hover:text-fg"
                  >
                    <ArrowLeft size={15} />
                    Kembali
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    disabled={seats.length !== qty}
                    className="inline-flex items-center gap-2 rounded-full bg-volt px-5 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-40"
                  >
                    Lanjut ke Pembayaran
                    <ArrowRight size={15} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <div className="space-y-2.5">
                  {PAYMENTS.map((method) => {
                    const Icon = method.icon;
                    const active = payment === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPayment(method.id)}
                        aria-pressed={active}
                        className={`flex w-full items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                          active
                            ? "border-accent bg-volt/[0.06]"
                            : "border-fg/10 bg-page hover:border-fg/25"
                        }`}
                      >
                        <span
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${
                            active ? "bg-volt text-ink" : "bg-fg/5 text-fg/50"
                          }`}
                        >
                          <Icon size={18} />
                        </span>
                        <span className="flex-1">
                          <span className="block text-sm font-semibold">{method.label}</span>
                          <span className="block text-xs text-fg/40">{method.desc}</span>
                        </span>
                        <span
                          className={`grid h-5 w-5 place-items-center rounded-full border ${
                            active ? "border-accent bg-volt text-ink" : "border-fg/20"
                          }`}
                        >
                          {active && <Check size={11} strokeWidth={3} />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4">
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-fg/40">
                    Kode promo
                  </p>
                  {promoApplied ? (
                    <div className="flex items-center justify-between rounded-xl border border-accent/30 bg-volt/[0.06] px-4 py-3">
                      <span className="flex items-center gap-2 text-sm text-accent">
                        <Tag size={14} />
                        {promoApplied} · potongan 10%
                      </span>
                      <button
                        type="button"
                        onClick={() => setPromoApplied(null)}
                        aria-label="Hapus kode promo"
                        className="text-fg/50 hover:text-fg"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        className={INPUT_CLS}
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Contoh: WAVE10"
                        aria-label="Kode promo"
                      />
                      <button
                        type="button"
                        onClick={applyPromo}
                        className="shrink-0 rounded-xl border border-accent/40 px-4 text-xs font-semibold text-accent transition-colors hover:bg-volt/10"
                      >
                        Terapkan
                      </button>
                    </div>
                  )}
                  {promoError && <p className="mt-1.5 text-xs text-red-400">{promoError}</p>}
                </div>

                <div className="mt-4 rounded-xl border border-fg/10 bg-page p-4 text-sm">
                  <div className="flex justify-between py-0.5 text-fg/60">
                    <span>
                      {tier.name} × {qty}
                    </span>
                    <span>{formatIDR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between py-0.5 text-fg/60">
                    <span>Kursi</span>
                    <span>{seats.join(", ")}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between py-0.5 text-fg/60">
                      <span>Promo {promoApplied}</span>
                      <span className="text-accent">−{formatIDR(discount)}</span>
                    </div>
                  )}
                  <div className="mt-2 flex justify-between border-t border-fg/10 pt-2.5 font-semibold">
                    <span>Total bayar</span>
                    <span className="font-display text-base text-accent">{formatIDR(total)}</span>
                  </div>
                </div>

                <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-fg/35">
                  <ShieldCheck size={14} className="mt-0.5 shrink-0 text-accent/70" />
                  Demo: pembayaran disimulasikan. Tidak ada transaksi nyata dan tidak ada data
                  yang dikirim ke server.
                </p>

                <div className="sticky bottom-0 z-10 -mx-5 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-fg/10 bg-surface px-5 pb-1 pt-4 sm:-mx-6 sm:px-6">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={processing}
                    className="inline-flex items-center gap-1.5 text-sm text-fg/50 transition-colors hover:text-fg disabled:opacity-40"
                  >
                    <ArrowLeft size={15} />
                    Kembali
                  </button>
                  <button
                    type="button"
                    onClick={pay}
                    disabled={processing}
                    className="inline-flex items-center gap-2 rounded-full bg-volt px-5 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-70"
                  >
                    {processing ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        Memproses…
                      </>
                    ) : (
                      <>Bayar {formatIDR(total)}</>
                    )}
                  </button>
                </div>
              </div>
            )}

            {step === 4 && order && (
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-volt/10 text-accent">
                    <CheckCircle2 size={22} />
                  </span>
                  <div>
                    <p className="font-display text-base font-bold">Pembayaran berhasil</p>
                    <p className="text-xs text-fg/45">
                      E-tiket tersimpan di perangkat ini · {order.id}
                    </p>
                  </div>
                </div>

                <ETicket order={order} />

                <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-fg/15 px-5 py-3 text-sm text-fg/75 transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    <Printer size={15} />
                    Cetak / Simpan PDF
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-volt px-6 py-3 text-sm font-semibold text-ink"
                  >
                    Selesai
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
