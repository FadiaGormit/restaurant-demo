import { useState, useEffect } from "react";
import { dishes, MAX_QTY } from "./data";
import RestaurantScreen from "./components/RestaurantScreen";
import CheckoutScreen from "./components/CheckoutScreen";
import SuccessScreen from "./components/SuccessScreen";
import DemoSheet from "./components/DemoSheet";
import "./App.css";

export default function App() {
  const [screen, setScreen] = useState("menu"); // menu | checkout | success
  const [qty, setQtyState] = useState({});
  const [scenario, setScenario] = useState("evening");
  const [expireSignal, setExpireSignal] = useState(0);
  const [order, setOrder] = useState(null);
  const [showDemo, setShowDemo] = useState(false);
  const [now, setNow] = useState(() => new Date()); // one clock for the teaser and the basket slots

  function setQty(id, n) {
    setQtyState((q) => {
      const next = { ...q, [id]: Math.min(MAX_QTY, Math.max(0, n)) };
      if (next[id] === 0) delete next[id];
      return next;
    });
  }

  const count = Object.values(qty).reduce((s, n) => s + n, 0);
  const subtotal = dishes.reduce((s, d) => s + d.price * (qty[d.id] ?? 0), 0);

  // An empty basket sends the user back to the menu.
  const current = screen === "checkout" && count === 0 ? "menu" : screen;

  // A new screen always starts at the top (otherwise the basket opens mid-page).
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [current]);

  // Keep the menu teaser's times current while the user browses.
  useEffect(() => {
    if (current !== "menu") return;
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, [current]);

  function reset() {
    setQtyState({});
    setOrder(null);
    setScreen("menu");
    setScenario("evening");
  }

  return (
    <div className="phone">
      {current === "menu" && (
        <RestaurantScreen
          qty={qty}
          setQty={setQty}
          subtotal={subtotal}
          count={count}
          scenario={scenario}
          now={now}
          onCheckout={() => { setNow(new Date()); setScreen("checkout"); }}
          onDemo={() => setShowDemo(true)}
        />
      )}
      {current === "checkout" && (
        <CheckoutScreen
          qty={qty}
          setQty={setQty}
          scenario={scenario}
          now={now}
          onRefreshTime={() => setNow(new Date())}
          expireSignal={expireSignal}
          onBack={() => setScreen("menu")}
          onPay={(o) => { setOrder(o); setScreen("success"); }}
          onDemo={() => setShowDemo(true)}
        />
      )}
      {current === "success" && order && (
        <SuccessScreen order={order} onNew={reset} onDemo={() => setShowDemo(true)} />
      )}
      {showDemo && (
        <DemoSheet
          scenario={scenario}
          onScenario={setScenario}
          onExpire={() => setExpireSignal((n) => n + 1)}
          onReset={reset}
          onClose={() => setShowDemo(false)}
        />
      )}
    </div>
  );
}
