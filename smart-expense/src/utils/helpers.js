export function formatINR(value) {
  const n = Number(value) || 0;
  return n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
}

export function clampMoney(input) {
  const n = Number(input);
  if (Number.isNaN(n)) return 0;
  return Math.max(0, Math.round(n));
}

export function makeId() {
  return "t_" + Math.random().toString(16).slice(2) + "_" + Date.now().toString(16);
}

export function todayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}