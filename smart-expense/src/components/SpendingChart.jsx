import { useMemo } from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { formatINR } from "../utils/helpers";

function toDayLabel(iso) {
  const [, m, d] = iso.split("-");
  return `${d}/${m}`;
}

export default function SpendingChart({ items }) {
  const data = useMemo(() => {
    const map = new Map();
    for (const t of items) {
      const key = t.date;
      const prev = map.get(key) || { date: key, income: 0, expense: 0 };
      if (t.type === "income") prev.income += t.amount;
      else prev.expense += t.amount;
      map.set(key, prev);
    }
    return Array.from(map.values())
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((x) => ({ ...x, label: toDayLabel(x.date) }));
  }, [items]);

  return (
    <div style={styles.card}>
      <div style={styles.title}>Income vs Expense</div>
      <div style={styles.sub}>By date</div>

      <div style={{ width: "100%", height: 260, marginTop: 10 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="4 6" />
            <XAxis dataKey="label" />
            <YAxis tickFormatter={(v) => (v >= 1000 ? `${Math.round(v / 1000)}k` : v)} />
            <Tooltip formatter={(v) => formatINR(v)} />
            <Line type="monotone" dataKey="income" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="expense" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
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
  title: { color: "white", fontWeight: 900, fontSize: 16 },
  sub: { color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 4 },
};