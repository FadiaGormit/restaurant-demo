// "Le prix du temps": the delivery fee follows the real load of kitchens and riders.
// All values are simulated for the prototype (not Deliveroo's real fees).

export const SCENARIOS = {
  evening: { label: "Soirée chargée", hint: "Pic de commandes, cuisines pleines", load: [0.95, 0.8, 0.5, 0.2] },
  rain: { label: "Soirée de pluie", hint: "Très forte demande, peu de livreurs", load: [1, 0.9, 0.7, 0.45] },
  calm: { label: "Après-midi calme", hint: "Peu de commandes, écarts faibles", load: [0.35, 0.3, 0.25, 0.2] },
};

const OFFSETS = [0, 30, 60, 105]; // minutes after the earliest slot
export const FREE_BELOW = 0.25; // below this load, delivery is free
export const LOCK_SECONDS = 600; // a price is guaranteed for 10 minutes

const round1 = (n) => Math.round(n * 10) / 10;
const round2 = (n) => Math.round(n * 100) / 100;

// Free when kitchens and riders are idle, up to ~5 € at the peak.
export const feeFor = (load) => (load <= FREE_BELOW ? 0 : round1(0.9 + ((load - FREE_BELOW) / (1 - FREE_BELOW)) * 4.6));

export function levelOf(load) {
  if (load >= 0.75) return { key: "high", label: "Très demandé", bars: 3 };
  if (load >= 0.45) return { key: "mid", label: "Demandé", bars: 2 };
  return { key: "low", label: "Calme", bars: 1 };
}

export function buildSlots(scenarioKey, now) {
  const { load } = SCENARIOS[scenarioKey];
  const slots = OFFSETS.map((offset, i) => {
    const time = new Date(now.getTime() + (30 + offset) * 60000);
    time.setMinutes(Math.ceil(time.getMinutes() / 5) * 5, 0, 0);
    return { id: i, asap: i === 0, time, fee: feeFor(load[i]), load: load[i], level: levelOf(load[i]) };
  });
  const base = slots[0].fee;
  const min = Math.min(...slots.map((s) => s.fee));
  const bestId = base - min >= 0.2 ? slots.find((s) => s.fee === min).id : -1; // earliest of the cheapest
  return slots.map((s) => ({ ...s, free: s.fee === 0, saving: round2(base - s.fee), best: s.id === bestId }));
}

export function computeFees(subtotal, deliveryFee, minOrder) {
  const service = round2(Math.min(1.5, Math.max(0.69, subtotal * 0.05)));
  const small = subtotal > 0 && subtotal < minOrder ? 2 : 0;
  return { subtotal, delivery: deliveryFee, service, small, total: round2(subtotal + deliveryFee + service + small) };
}

export const eur = (n) => new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(n);
export const hhmm = (d) => d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

export const feeLabel = (n) => (n === 0 ? "Gratuit" : eur(n));
