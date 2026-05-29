import { motion } from "framer-motion";

export default function KPICards({ data }: any) {
  const topCategory = Object.keys(data.top_categories ?? {})[0] ?? "—";
  const slaPct = data.total_tickets
    ? (((data.total_tickets - data.sla_breached_tickets) / data.total_tickets) * 100).toFixed(1)
    : "—";

  const cards = [
    {
      color: "blue",
      accentColor: "#4F6EF7",
      bgColor: "#EEF1FF",
      label: "Total Tickets",
      value: data.total_tickets?.toLocaleString() ?? "—",
      delta: "↑ 8%",
      deltaType: "up",
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#4F6EF7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 12h6M9 16h6M9 8h3M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
        </svg>
      ),
    },
    {
      color: "green",
      accentColor: "#22C55E",
      bgColor: "#F0FDF4",
      label: "Avg MTTR",
      value: `${data.average_mttr_hours ?? "—"}h`,
      delta: "↓ 12%",
      deltaType: "up",
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
    },
    {
      color: "red",
      accentColor: "#F04848",
      bgColor: "#FFF0F0",
      label: "SLA Breaches",
      value: data.sla_breached_tickets ?? "—",
      delta: "↑ 4%",
      deltaType: "down",
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#F04848" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
    },
    {
      color: "amber",
      accentColor: "#F59E0B",
      bgColor: "#FFFBEB",
      label: "SLA Success Rate",
      value: `${slaPct}%`,
      delta: "↑ 3%",
      deltaType: "up",
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      ),
    },
  ];

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 16,
      marginBottom: 24,
    }}>
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07, duration: 0.35 }}
          whileHover={{ y: -3, boxShadow: "0 8px 24px rgba(0,0,0,0.09)" }}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            padding: 20,
            position: "relative",
            overflow: "hidden",
            cursor: "default",
          }}
        >
          {/* Bottom accent bar */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            height: 3, borderRadius: "0 0 14px 14px",
            background: card.accentColor,
          }} />

          {/* Top row */}
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: card.bgColor,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {card.icon}
            </div>
            <span style={{
              fontSize: 11, fontWeight: 600,
              padding: "3px 8px", borderRadius: 20,
              background: card.deltaType === "up" ? "#F0FDF4" : "#FFF0F0",
              color: card.deltaType === "up" ? "#22C55E" : "#F04848",
            }}>
              {card.delta}
            </span>
          </div>

          <div style={{
            fontSize: 26, fontWeight: 600, letterSpacing: "-1px",
            color: "var(--ink)", fontFamily: "var(--mono)",
            lineHeight: 1, marginBottom: 4,
          }}>
            {card.value}
          </div>
          <div style={{ fontSize: 12, color: "var(--ink3)", fontWeight: 500 }}>
            {card.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}