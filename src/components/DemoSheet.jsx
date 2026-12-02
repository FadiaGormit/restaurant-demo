import { SCENARIOS } from "../pricing";

// Facilitator tools: change the simulated load, expire the guaranteed price, reset.
export default function DemoSheet({ scenario, onScenario, onExpire, onReset, onClose }) {
  return (
    <div className="sheet-overlay" onClick={onClose}>
      <div className="sheet" role="dialog" aria-label="Contrôles de démonstration" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grip" />
        <h2>Contrôles de démo</h2>
        <p className="help">Simule la situation du moment, puis observez les écrans.</p>

        <div className="scenarios" role="radiogroup" aria-label="Charge simulée">
          {Object.entries(SCENARIOS).map(([key, s]) => (
            <button
              key={key}
              role="radio"
              aria-checked={scenario === key}
              className={`scenario ${scenario === key ? "selected" : ""}`}
              onClick={() => onScenario(key)}
            >
              <strong>{s.label}</strong>
              <span>{s.hint}</span>
            </button>
          ))}
        </div>

        <button className="btn-outline" onClick={() => { onExpire(); onClose(); }}>Faire expirer le prix garanti</button>
        <button className="btn-outline" onClick={() => { onReset(); onClose(); }}>Réinitialiser le parcours</button>
        <p className="foot">Frais simulés : ils ne reflètent pas les tarifs réels de Deliveroo.</p>
        <button className="cta cta-secondary" onClick={onClose}>Fermer</button>
      </div>
    </div>
  );
}
