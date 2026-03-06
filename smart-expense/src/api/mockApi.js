const STORAGE_KEY = "smartexpense_transactions_v1";

const seed = [
  { id: "t1", type: "income", title: "Salary", amount: 50000, date: "2026-02-01", category: "Job" },
  { id: "t2", type: "expense", title: "Food", amount: 450, date: "2026-02-05", category: "Food" },
  { id: "t3", type: "expense", title: "Gym", amount: 1200, date: "2026-02-10", category: "Health" },
];

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function load() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return seed;
  try {
    return JSON.parse(raw);
  } catch {
    return seed;
  }
}

function save(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export async function fetchTransactions() {
  await sleep(500);
  return load();
}

export async function createTransaction(txn) {
  await sleep(400);
  const data = load();
  data.unshift(txn);
  save(data);
  return txn;
}

export async function deleteTransaction(id) {
  await sleep(300);
  const data = load().filter((t) => t.id !== id);
  save(data);
  return { ok: true };
}