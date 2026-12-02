import { restaurant } from "../data";
import { eur, feeLabel, hhmm } from "../pricing";
import { Check } from "./Icons";

export default function SuccessScreen({ order, onNew, onDemo }) {
  const { slot, fees, saved, savedPct, lines } = order;
  return (
    <div className="screen success">
      <button className="demo-pill demo-pill-abs" onClick={onDemo}>Démo</button>
      <div className="success-badge"><Check /></div>
      <h1>{slot.asap ? "Votre commande est lancée" : "Votre commande est programmée"}</h1>
      <p className="success-time">
        Livraison {slot.asap ? "d'ici" : "prévue à"} <strong>{hhmm(slot.time)}</strong>
      </p>
      <p className="help">{restaurant.name} prépare votre commande au bon moment pour qu'elle arrive chaude.</p>

      {saved > 0.001 && (
        <div className="saved-card">
          <strong>{eur(saved)} économisés</strong>
          <span>en choisissant ce créneau plus calme, soit −{savedPct} % sur votre commande</span>
        </div>
      )}

      <section className="block">
        {lines.map((l) => (
          <div key={l.id} className="row"><span>{l.qty} × {l.name}</span><span>{eur(l.price * l.qty)}</span></div>
        ))}
        <div className="row"><span>Livraison</span><span className={fees.delivery === 0 ? "is-free" : ""}>{feeLabel(fees.delivery)}</span></div>
        <div className="row"><span>Frais de service</span><span>{eur(fees.service)}</span></div>
        {fees.small > 0 && <div className="row"><span>Frais de petite commande</span><span>{eur(fees.small)}</span></div>}
        <div className="row total"><span>Total payé</span><span>{eur(fees.total)}</span></div>
      </section>

      <div className="sticky-cta">
        <button className="cta cta-secondary" onClick={onNew}>Nouvelle commande</button>
      </div>
    </div>
  );
}
