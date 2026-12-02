import { useState, useEffect, useMemo, useRef } from "react";
import { restaurant, dishes, MAX_QTY } from "../data";
import { LOCK_SECONDS, buildSlots, computeFees, eur, feeLabel, hhmm } from "../pricing";
import { Back, Plus, Minus, Lock, Info } from "./Icons";

function Bars({ level }) {
  return (
    <span className={`bars bars-${level.key}`} aria-hidden="true">
      {[1, 2, 3].map((i) => <i key={i} className={i <= level.bars ? "on" : ""} />)}
    </span>
  );
}

export default function CheckoutScreen({ qty, setQty, scenario, now, onRefreshTime, expireSignal, onBack, onPay, onDemo }) {
  const [priced, setPriced] = useState(scenario); // the load the displayed prices were computed from
  const [lockLeft, setLockLeft] = useState(LOCK_SECONDS);
  const [handledSignal, setHandledSignal] = useState(expireSignal); // demo "expire" requests already acknowledged
  const [slotId, setSlotId] = useState(0);
  const [why, setWhy] = useState(false);
  const [paying, setPaying] = useState(false);
  const payTimer = useRef(null);

  // Leaving the screen (back, demo reset) must cancel a payment in progress, not complete it later.
  useEffect(() => () => clearTimeout(payTimer.current), []);

  const lines = dishes.filter((d) => (qty[d.id] ?? 0) > 0);
  const subtotal = lines.reduce((s, d) => s + d.price * qty[d.id], 0);

  const slots = useMemo(() => buildSlots(priced, now), [priced, now]);
  const slot = slots[slotId];
  const fees = computeFees(subtotal, slot.fee, restaurant.minOrder);
  const asapFees = computeFees(subtotal, slots[0].fee, restaurant.minOrder);
  const saved = Math.max(0, asapFees.total - fees.total);
  const savedPct = asapFees.total > 0 ? Math.round((saved / asapFees.total) * 100) : 0;

  const expired = lockLeft <= 0 || expireSignal > handledSignal;
  const stale = priced !== scenario; // the load changed since these prices were computed

  useEffect(() => {
    if (expired) return;
    const t = setInterval(() => setLockLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [expired]);

  function refresh() {
    onRefreshTime(); // slot times move forward with the new prices
    setHandledSignal(expireSignal);
    setPriced(scenario);
    setLockLeft(LOCK_SECONDS);
  }

  function pay() {
    setPaying(true);
    payTimer.current = setTimeout(() => onPay({ slot, fees, saved, savedPct, lines: lines.map((d) => ({ ...d, qty: qty[d.id] })) }), 1400);
  }

  const mm = String(Math.floor(lockLeft / 60)).padStart(2, "0");
  const ss = String(lockLeft % 60).padStart(2, "0");
  const toFree = restaurant.minOrder - subtotal;

  return (
    <div className="screen checkout">
      <header className="topbar">
        <button className="round-btn" aria-label="Retour" disabled={paying} onClick={onBack}><Back /></button>
        <div>
          <h1>Panier</h1>
          <p>{restaurant.name}</p>
        </div>
        <button className="demo-pill" onClick={onDemo}>Démo</button>
      </header>

      {expired && (
        <div className="banner banner-warn" role="alert">
          <div>
            <strong>Votre prix n'est plus garanti</strong>
            <p>{stale ? "La demande a changé : les frais peuvent être différents." : "Actualisez pour confirmer le prix."}</p>
          </div>
          <button className="btn-small" onClick={refresh}>Actualiser</button>
        </div>
      )}

      <section className="block">
        {lines.map((d) => (
          <div key={d.id} className="line">
            <span className="line-emoji" style={{ background: d.tint }} aria-hidden="true">{d.emoji}</span>
            <div className="line-text">
              <strong>{d.name}</strong>
              <span>{eur(d.price * qty[d.id])}</span>
            </div>
            <div className="stepper stepper-inline">
              <button aria-label={`Retirer un ${d.name}`} onClick={() => setQty(d.id, qty[d.id] - 1)}><Minus /></button>
              <span>{qty[d.id]}</span>
              <button aria-label={`Ajouter un ${d.name}`} disabled={qty[d.id] >= MAX_QTY} onClick={() => setQty(d.id, qty[d.id] + 1)}><Plus /></button>
            </div>
          </div>
        ))}
      </section>

      <section className="block">
        <h2>Quand voulez-vous être livré ?</h2>
        <p className="help">Plus les cuisines et les livreurs sont disponibles, moins vous payez de frais de livraison.</p>

        <div className="slots" role="radiogroup" aria-label="Créneau de livraison">
          {slots.map((s) => (
            <button
              key={s.id}
              role="radio"
              aria-checked={slotId === s.id}
              className={`slot ${slotId === s.id ? "selected" : ""}`}
              onClick={() => setSlotId(s.id)}
            >
              <span className="radio" aria-hidden="true" />
              <span className="slot-main">
                <strong>{s.asap ? "Dès que possible" : `À ${hhmm(s.time)}`}</strong>
                <span className="slot-sub">{s.asap ? `Vers ${hhmm(s.time)} · 25–35 min` : `Livraison vers ${hhmm(s.time)}`}</span>
                <span className={`demand demand-${s.level.key}`}><Bars level={s.level} /> {s.level.label}</span>
              </span>
              <span className="slot-price">
                <strong className={s.free ? "is-free" : ""}>{feeLabel(s.fee)}</strong>
                {s.saving > 0 ? <span className="saving">−{eur(s.saving)}</span> : <span className="slot-sub">frais</span>}
                {s.best && <span className="best">{s.free ? "Livraison offerte" : "Meilleur prix"}</span>}
              </span>
            </button>
          ))}
        </div>

        <p className={`lock ${expired ? "lock-off" : ""}`}>
          <Lock /> {expired ? "Prix non garanti" : <>Prix garanti encore <b>{mm}:{ss}</b></>}
        </p>
        <button className="link-btn" onClick={() => setWhy(!why)} aria-expanded={why}>
          <Info /> Pourquoi ces frais changent-ils ?
        </button>
        {why && (
          <p className="why">
            Les frais de livraison suivent la demande réelle du moment : nombre de commandes en cuisine et de livreurs disponibles.
            Choisir un créneau plus calme étale les commandes, ce qui réduit l'attente et le coût. Le prix affiché est garanti 10 minutes.
          </p>
        )}
      </section>

      <section className="block">
        <h2>Récapitulatif</h2>
        <div className="row"><span>Sous-total</span><span>{eur(fees.subtotal)}</span></div>
        <div className="row"><span>Livraison ({slot.asap ? "dès que possible" : hhmm(slot.time)})</span><span className={fees.delivery === 0 ? "is-free" : ""}>{feeLabel(fees.delivery)}</span></div>
        <div className="row"><span>Frais de service</span><span>{eur(fees.service)}</span></div>
        {fees.small > 0 && <div className="row"><span>Frais de petite commande</span><span>{eur(fees.small)}</span></div>}
        <div className="row total"><span>Total</span><span>{eur(fees.total)}</span></div>
        {saved > 0.001 && (
          <div className="saved-chip">
            <strong>−{eur(saved)}</strong>
            <span>Vous économisez {savedPct} % par rapport à « dès que possible »</span>
          </div>
        )}
        {toFree > 0 && (
          <p className="nudge">Ajoutez {eur(toFree)} pour supprimer les frais de petite commande (2,00 €).</p>
        )}
      </section>

      <div className="sticky-cta">
        <button className="cta" disabled={expired || paying} onClick={pay}>
          {paying ? <span className="spinner" aria-label="Paiement en cours" /> : (
            <>
              <span className="cta-label">Payer · {slot.asap ? "dès que possible" : `livraison ${hhmm(slot.time)}`}</span>
              <span className="cta-total">{eur(fees.total)}</span>
            </>
          )}
        </button>
        {expired && <p className="cta-note">Actualisez le prix pour payer.</p>}
      </div>
    </div>
  );
}
