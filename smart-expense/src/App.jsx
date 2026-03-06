import { useEffect, useMemo, useState } from "react";
import StatCard from "./components/StatCard";
import TransactionForm from "./components/TransactionForm";
import TransactionsList from "./components/TransactionsList";
import SpendingChart from "./components/SpendingChart";
import { api } from "./api/api";
import { formatINR } from "./utils/helpers";

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
  let mounted = true;

  (async () => {
    try {
      const res = await api.get("/transactions");
      if (mounted) setItems(res.data);
    } catch (e) {
      console.log(e);
    } finally {
      if (mounted) setLoading(false);
    }
  })();

  return () => (mounted = false);
}, []);

  const stats = useMemo(() => {
    let income = 0;
    let expense = 0;
    for (const t of items) {
      if (t.type === "income") income += t.amount;
      else expense += t.amount;
    }
    return { income, expense, balance: income - expense };
  }, [items]);

  async function onAdd(txn) {
  setBusy(true);
  try {
    // send only fields DB needs (NO id)
    const payload = {
      type: txn.type,
      title: txn.title,
      amount: txn.amount,
      date: txn.date,
      category: txn.category,
    };

    const res = await api.post("/transactions", payload);

    // add DB response (has numeric id)
    setItems((prev) => [res.data, ...prev]);

    setToast("Transaction added ✅");
    setTimeout(() => setToast(""), 1500);
  } catch (e) {
    console.log("ADD ERROR:", e?.response?.data || e.message);
    setToast("Failed to add ❌");
    setTimeout(() => setToast(""), 1500);
  } finally {
    setBusy(false);
  }
}

 async function onDelete(id) {
  setBusy(true);
  try {
    await api.delete(`/transactions/${id}`);
    setItems((prev) => prev.filter((t) => t.id !== id));
    setToast("Deleted 🗑️");
    setTimeout(() => setToast(""), 1200);
  } catch (e) {
    console.log("DELETE ERROR:", e?.response?.data || e.message);
    setToast("Failed to delete ❌");
    setTimeout(() => setToast(""), 1200);
  } finally {
    setBusy(false);
  }
}

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <div style={styles.brand}>SmartExpense</div>
          <div style={styles.tag}>Personal Finance Dashboard • React • Mock API</div>
        </div>
        <div style={styles.pill}>{loading ? "Loading..." : busy ? "Saving..." : "Ready"}</div>
      </header>

      <main style={styles.main}>
        <section style={styles.gridTop}>
          <StatCard label="Balance" value={formatINR(stats.balance)} sub="Income - Expense" />
          <StatCard label="Income" value={formatINR(stats.income)} />
          <StatCard label="Expense" value={formatINR(stats.expense)} />
        </section>

        <section style={styles.gridMid}>
          <SpendingChart items={items} />
          <TransactionForm onAdd={onAdd} />
        </section>

        <section style={styles.gridBottom}>
          <TransactionsList items={items} onDelete={onDelete} />
        </section>
      </main>

      {toast ? <div style={styles.toast}>{toast}</div> : null}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "24px 18px 40px",
    background:
      "radial-gradient(1000px 700px at 20% 10%, rgba(99,102,241,0.35), transparent 60%), radial-gradient(800px 500px at 80% 20%, rgba(236,72,153,0.28), transparent 55%), #0b1020",
  },
  header: {
    Width: "100%",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    padding: "10px 4px 18px",
    color: "white",
  },
  brand: { fontSize: 28, fontWeight: 900, letterSpacing: 0.4 },
  tag: { fontSize: 13, color: "rgba(255,255,255,0.65)", marginTop: 4 },
  pill: {
    padding: "10px 12px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,0.16)",
    background: "rgba(255,255,255,0.06)",
    color: "rgba(255,255,255,0.85)",
    fontWeight: 700,
    fontSize: 13,
    minWidth: 90,
    textAlign: "center",
  },
  main: { Width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 16 },
  gridTop: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12 },
  gridMid: { display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 12, alignItems: "start" },
  gridBottom: { display: "grid", gridTemplateColumns: "1fr", gap: 12 },
  toast: {
    position: "fixed",
    right: 16,
    bottom: 16,
    padding: "10px 12px",
    borderRadius: 12,
    background: "rgba(0,0,0,0.6)",
    border: "1px solid rgba(255,255,255,0.14)",
    color: "white",
    fontWeight: 700,
  },
};