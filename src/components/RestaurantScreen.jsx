import { useState, useEffect } from "react";
import { restaurant, CATEGORIES, dishes, MAX_QTY } from "../data";
import { buildSlots, eur, feeLabel, hhmm } from "../pricing";
import { Back, Plus, Minus, Star } from "./Icons";

function Stepper({ dish, qty, onChange }) {
  if (qty === 0) {
    return (
      <button className="add-fab" aria-label={`Ajouter ${dish.name}`} onClick={() => onChange(1)}>
        <Plus />
      </button>
    );
  }
  return (
    <div className="stepper">
      <button aria-label={`Retirer un ${dish.name}`} onClick={() => onChange(qty - 1)}><Minus /></button>
      <span aria-live="polite">{qty}</span>
      <button aria-label={`Ajouter un ${dish.name}`} disabled={qty >= MAX_QTY} onClick={() => onChange(qty + 1)}><Plus /></button>
    </div>
  );
}

// The entry point of the feature: the delivery price depends on when you choose to be delivered.
function TimePriceTeaser({ scenario, now }) {
  const slots = buildSlots(scenario, now);
  const max = Math.max(...slots.map((s) => s.fee));
  const best = slots.find((s) => s.best);
  const from = Math.min(...slots.map((s) => s.fee));
  return (
    <section className="teaser" aria-label="Prix de livraison selon l'heure">
      <div className="teaser-head">
        <strong>{from === 0 ? `Livraison offerte à ${hhmm(best.time)}` : `Livraison à partir de ${eur(from)}`}</strong>
        <span className="teaser-sub">
          {best ? (best.free ? `Au lieu de ${eur(slots[0].fee)} si vous la voulez maintenant` : `Au lieu de ${eur(slots[0].fee)} maintenant : −${eur(best.saving)}`) : "Le prix varie selon l'heure choisie"}
        </span>
      </div>
      <div className="teaser-bars" role="img" aria-label="Frais de livraison par créneau">
        {slots.map((s) => (
          <div key={s.id} className={`teaser-col ${s.best ? "is-best" : ""}`}>
            <span className={`teaser-fee ${s.free ? "is-free" : ""}`}>{feeLabel(s.fee)}</span>
            <span className="teaser-bar" style={{ height: `${s.free ? 10 : 22 + (s.fee / max) * 54}px` }} />
            <span className="teaser-time">{s.asap ? "Dès que possible" : hhmm(s.time)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function RestaurantScreen({ qty, setQty, subtotal, count, scenario, now, onCheckout, onDemo }) {
  const [tab, setTab] = useState(CATEGORIES[0]);

  // The highlighted tab follows the section being read.
  useEffect(() => {
    function onScroll() {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = CATEGORIES[0];
      for (const c of CATEGORIES) {
        const el = document.getElementById(`cat-${c}`);
        if (el && el.getBoundingClientRect().top <= 120) current = c;
      }
      setTab(atBottom ? CATEGORIES[CATEGORIES.length - 1] : current);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function goTo(cat) {
    setTab(cat);
    document.getElementById(`cat-${cat}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="screen">
      <header className="hero">
        <div className="hero-art" aria-hidden="true">🍕 🍝 🍷</div>
        <button className="round-btn hero-back" aria-label="Retour"><Back /></button>
        <button className="demo-pill" onClick={onDemo}>Démo</button>
      </header>

      <div className="restaurant-card">
        <h1>{restaurant.name}</h1>
        <p className="meta">{restaurant.cuisine}</p>
        <p className="meta">
          <span className="rating"><Star /> {restaurant.rating}</span> ({restaurant.reviews}+) · {restaurant.distance}
        </p>
      </div>

      <TimePriceTeaser scenario={scenario} now={now} />

      <nav className="tabs" aria-label="Catégories">
        {CATEGORIES.map((c) => (
          <button key={c} className={tab === c ? "active" : ""} onClick={() => goTo(c)}>{c}</button>
        ))}
      </nav>

      <main className="menu">
        {CATEGORIES.map((cat) => (
          <section key={cat} id={`cat-${cat}`} className="menu-section">
            <h2>{cat}</h2>
            {dishes.filter((d) => d.category === cat).map((dish) => (
              <article key={dish.id} className="dish">
                <div className="dish-text">
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>
                  <span className="dish-price">{eur(dish.price)}</span>
                </div>
                <div className="dish-visual" style={{ background: dish.tint }}>
                  <span aria-hidden="true">{dish.emoji}</span>
                  <Stepper dish={dish} qty={qty[dish.id] ?? 0} onChange={(n) => setQty(dish.id, n)} />
                </div>
              </article>
            ))}
          </section>
        ))}
      </main>

      {count > 0 && (
        <div className="sticky-cta">
          <button className="cta" onClick={onCheckout}>
            <span className="cta-count">{count}</span>
            <span className="cta-label">Voir le panier</span>
            <span className="cta-total">{eur(subtotal)}</span>
          </button>
        </div>
      )}
    </div>
  );
}
