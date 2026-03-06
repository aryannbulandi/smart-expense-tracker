export default function StatCard({ label, value, sub }) {
  return (
    <div style={styles.card}>
      <div style={styles.labelRow}>
        <span style={styles.label}>{label}</span>
        {sub ? <span style={styles.sub}>{sub}</span> : null}
      </div>
      <div style={styles.value}>{value}</div>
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
  labelRow: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 },
  label: { fontSize: 12, letterSpacing: 0.6, textTransform: "uppercase", color: "rgba(255,255,255,0.75)" },
  sub: { fontSize: 12, color: "rgba(255,255,255,0.6)" },
  value: { marginTop: 8, fontSize: 24, fontWeight: 700, color: "white" },
};