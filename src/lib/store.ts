import type { Tier } from "../data";

export interface Order {
  id: string;
  tierId: Tier["id"];
  qty: number;
  name: string;
  email: string;
  phone: string;
  payment: string;
  total: number;
  createdAt: string;
  seats?: string[];
  promo?: string;
  discount?: number;
  checkedInAt?: string;
}

const KEY = "fw26_orders_v1";

export function loadOrders(): Order[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Order[]) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): void {
  try {
    const orders = loadOrders().filter((existing) => existing.id !== order.id);
    localStorage.setItem(KEY, JSON.stringify([order, ...orders].slice(0, 30)));
  } catch {
    // Storage bisa tidak tersedia (mode privat) — alur tetap berjalan.
  }
}

export function takenSeats(): Set<string> {
  const seats = new Set<string>();
  for (const order of loadOrders()) {
    for (const seat of order.seats ?? []) seats.add(seat);
  }
  return seats;
}

export function findOrderByCode(code: string): Order | null {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return null;
  return loadOrders().find((order) => order.id.toUpperCase() === normalized) ?? null;
}

export function makeOrderId(): string {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let id = "";
  const bytes = new Uint32Array(6);
  crypto.getRandomValues(bytes);
  for (let i = 0; i < 6; i++) {
    id += alphabet[bytes[i] % alphabet.length];
  }
  return `FW26-${id}`;
}

export function formatIDR(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}
