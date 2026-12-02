const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

export const Back = () => <svg {...base}><path d="M15 18l-6-6 6-6" /></svg>;
export const Plus = () => <svg {...base}><path d="M12 5v14M5 12h14" /></svg>;
export const Minus = () => <svg {...base}><path d="M5 12h14" /></svg>;
export const Lock = () => <svg {...base} width="16" height="16"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></svg>;
export const Check = () => <svg {...base} width="28" height="28" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg>;
export const Star = () => <svg {...base} width="14" height="14" fill="currentColor" strokeWidth="0"><path d="M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z" /></svg>;
export const Info = () => <svg {...base} width="16" height="16"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>;
