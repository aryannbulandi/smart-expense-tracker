import { useMemo, useState } from "react";
import { clampMoney, makeId, todayISO } from "../utils/helpers";

const categories = ["Food", "Travel", "Shopping", "Health", "Bills", "Job", "Other"];

export default function TransactionForm({ onAdd }) {
  const [type, setType] = useState("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(todayISO());
  const [category, setCategory] = useState("Food");
  const [error, setError] = useState("");

  const isValid = useMemo(() => {
    const a = Number(amount);
    return title.trim().length >= 2 && Number.isFinite(a) && a > 0 && date;
  }, [title, amount, date]);

  function submit(e) {
    e.preventDefault();
    setError("");

    if (!isValid) {
      setError("Please enter a valid title (min 2 chars), amount (> 0), and date.");
      return;
    }

    const txn = {
      id: makeId(),
      type,
      title: title.trim(),
      amount: clampMoney(amount),
      date,
      category,
    };

    onAdd(txn);
    setTitle("");
    setAmount("");
    setCategory("Food");
  }

  return (
    <div style={styles.card}>
      <div style={styles.cardTitle}>Add Transaction</div>

      <form onSubmit={submit} style={styles.form}>
        <div style={styles.row}>
          <button type="button" onClick={() => setType("income")} style={{ ...styles.toggle, ...(type === "income" ? styles.toggleActive : {}) }}>
            Income
          </button>
          <button type="button" onClick={() => setType("expense")} style={{ ...styles.toggle, ...(type === "expense" ? styles.toggleActive : {}) }}>
            Expense
          </button>
        </div>

        <label style={styles.label}>Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Salary, Food, Rent" style={styles.input} />

        <div style={styles.grid2}>
          <div>
            <label style={styles.label}>Amount</label>
            <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g., 1200" inputMode="numeric" style={styles.input} />
          </div>

          <div>
            <label style={styles.label}>Date</label>
            <input value={date} onChange={(e) => setDate(e.target.value)} type="date" style={styles.input} />
          </div>
        </div>

        <label style={styles.label}>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} style={styles.input}>
          {categories.map((c) => (
            <option value={c} key={c}>
              {c}
            </option>
          ))}
        </select>

        {error ? <div style={styles.error}>{error}</div> : null}

        <button type="submit" style={{ ...styles.btn, opacity: isValid ? 1 : 0.7 }}>
          Add
        </button>
      </form>
    </div>
  );
}

const styles = {
  card: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: 16,
    padding: 16,
    backdropFilter: "blur(10px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
  },
  cardTitle: { fontWeight: 700, fontSize: 16, color: "white", marginBottom: 12 },
  form: { display: "flex", flexDirection: "column", gap: 10 },
  row: { display: "flex", gap: 10 },
  toggle: {
    flex: 1,
    border: "1px solid rgba(255,255,255,0.18)",
    background: "rgba(0,0,0,0.12)",
    color: "rgba(255,255,255,0.85)",
    padding: "10px 12px",
    borderRadius: 12,
    cursor: "pointer",
    fontWeight: 600,
  },
  toggleActive: {
    background: "linear-gradient(135deg, rgba(99,102,241,0.7), rgba(236,72,153,0.55))",
    border: "1px solid rgba(255,255,255,0.25)",
    color: "white",
  },
  label: { fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 2 },
  input: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(0,0,0,0.15)",
    color: "white",
    outline: "none",
  },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 },
  btn: {
    marginTop: 4,
    padding: "12px 12px",
    borderRadius: 12,
    border: "none",
    cursor: "pointer",
    fontWeight: 800,
    color: "white",
    background: "linear-gradient(135deg, rgba(34,197,94,0.85), rgba(59,130,246,0.75))",
  },
  error: {
    padding: 10,
    borderRadius: 12,
    background: "rgba(239,68,68,0.15)",
    border: "1px solid rgba(239,68,68,0.25)",
    color: "rgba(255,255,255,0.9)",
    fontSize: 13,
  },
};