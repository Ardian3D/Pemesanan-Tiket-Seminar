import { useState } from "react";
import type { Tier } from "./data";
import { loadOrders, saveOrder, type Order } from "./lib/store";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Speakers from "./components/Speakers";
import Schedule from "./components/Schedule";
import Tickets from "./components/Tickets";
import GateCheck from "./components/GateCheck";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Checkout from "./components/Checkout";
import OrdersModal from "./components/OrdersModal";

export default function App() {
  const [checkoutTier, setCheckoutTier] = useState<Tier | null>(null);
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());
  const [ordersOpen, setOrdersOpen] = useState(false);

  function handleComplete(order: Order) {
    saveOrder(order);
    setOrders(loadOrders());
  }

  function handleCheckIn(order: Order) {
    saveOrder(order);
    setOrders(loadOrders());
  }

  return (
    <div className="relative min-h-screen font-sans text-fg">
      <div className="ambient" aria-hidden />

      <Nav orderCount={orders.length} onOpenOrders={() => setOrdersOpen(true)} />

      <main className="relative z-10">
        <Hero />
        <Marquee />
        <About />
        <Speakers />
        <Schedule />
        <Tickets onSelect={setCheckoutTier} />
        <GateCheck orders={orders} onCheckIn={handleCheckIn} />
        <Faq />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      {checkoutTier && (
        <Checkout
          tier={checkoutTier}
          onClose={() => setCheckoutTier(null)}
          onComplete={handleComplete}
        />
      )}

      {ordersOpen && <OrdersModal orders={orders} onClose={() => setOrdersOpen(false)} />}
    </div>
  );
}
