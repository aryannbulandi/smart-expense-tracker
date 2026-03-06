import { formatINR } from "../utils/helpers";

export default function TransactionsList({ items, onDelete }) {
  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.title}>Transactions</div>
        <div style={styles.count}>{items.length} items</div>
      </div>

      <div style={styles.list}>
        {items.length === 0 ? (
          <div style={styles.empty}>No transactions yet. Add your first one 🚀</div>
        ) : (
          items.map((t) => (
            <div key={t.id} style={styles.row}>
              <div style={styles.left}>
                <div style={styles.nameRow}>
                  <span style={styles.name}>{t.title}</span>
                  <span style={styles.badge}>{t.category}</span>
                </div>
                <div style={styles.meta}>
                  <span style={styles.type(t.type)}>{t.type}</span>
                  <span style={styles.dot}>•</span>
                  <span>{t.date}</span>
                </div>
              </div>

              <div style={styles.right}>
                <div style={styles.amount(t.type)}>
                  {t.type === "expense" ? "-" : "+"}
                  {formatINR(t.amount)}
                </div>



              </div>
            </div>
          ))
        )}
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
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  title: { color: "white", fontWeight: 800, fontSize: 16 },
  count: { color: "rgba(255,255,255,0.6)", fontSize: 12 },
  list: { display: "flex", flexDirection: "column", gap: 10, maxHeight: 420, overflow: "auto" },
  empty: { color: "rgba(255,255,255,0.7)", padding: 14, background: "rgba(0,0,0,0.12)", borderRadius: 12 },
  row: {
    display: "flex",
    gap: 12,
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(0,0,0,0.12)",
  },
  left: { display: "flex", flexDirection: "column", gap: 6 },
  nameRow: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" },
  name: { color: "white", fontWeight: 700 },
  badge: {
    fontSize: 12,
    color: "rgba(255,255,255,0.75)",
    border: "1px solid rgba(255,255,255,0.18)",
    padding: "2px 8px",
    borderRadius: 999,
    background: "rgba(255,255,255,0.06)",
  },
  meta: { display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.6)", fontSize: 12 },
  dot: { opacity: 0.7 },
  type: (type) => ({
    textTransform: "capitalize",
    color: type === "income" ? "rgba(34,197,94,0.95)" : "rgba(239,68,68,0.95)",
    fontWeight: 700,
  }),
  right: { display: "flex", alignItems: "center", gap: 10 },
  amount: (type) => ({
    color: type === "income" ? "rgba(34,197,94,0.95)" : "rgba(239,68,68,0.95)",
    fontWeight: 900,
    minWidth: 120,
    textAlign: "right",
  }),
  del: {
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(0,0,0,0.12)",
    color: "rgba(255,255,255,0.8)",
    borderRadius: 10,
    padding: "6px 10px",
    cursor: "pointer",
  },
};