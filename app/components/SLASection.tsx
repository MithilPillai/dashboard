"use client";

export default function SLASection({ data }: any) {
  const total: number = data.total_tickets ?? 0;
  const breached: number = data.sla_breached_tickets ?? 0;
  const success: number = total - breached;
  const slaPct: number = total > 0 ? (success / total) * 100 : 0;

  const techSLA: Record<string, number> = data.technician_sla ?? {};

  const cards = [
    {
      label: "SLA Breaches",
      value: breached,
      accentColor: "#F04848",
      bgColor: "#FFF0F0",
      textColor: "#F04848",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F04848" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
    },
    {
      label: "SLA Success",
      value: success,
      accentColor: "#22C55E",
      bgColor: "#F0FDF4",
      textColor: "#22C55E",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
    },
    {
      label: "SLA Success Rate",
      value: `${slaPct.toFixed(1)}%`,
      accentColor: "#4F6EF7",
      bgColor: "#EEF1FF",
      textColor: "#4F6EF7",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4F6EF7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      ),
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {cards.map((card) => (
          <div key={card.label} style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            padding: 24,
            position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              height: 3, borderRadius: "0 0 14px 14px",
              background: card.accentColor,
            }} />
            <div style={{
              width: 40, height: 40, borderRadius: 11,
              background: card.bgColor,
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: 14,
            }}>
              {card.icon}
            </div>
            <div style={{
              fontSize: 32, fontWeight: 600, letterSpacing: "-1px",
              color: card.textColor, fontFamily: "var(--mono)", lineHeight: 1,
              marginBottom: 6,
            }}>
              {card.value}
            </div>
            <div style={{ fontSize: 13, color: "var(--ink3)", fontWeight: 500 }}>{card.label}</div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 14,
        padding: 24,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>SLA Compliance Overview</div>
          <span style={{
            fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 20,
            background: slaPct >= 90 ? "#F0FDF4" : slaPct >= 75 ? "#FFFBEB" : "#FFF0F0",
            color: slaPct >= 90 ? "#22C55E" : slaPct >= 75 ? "#F59E0B" : "#F04848",
          }}>
            {slaPct >= 90 ? "✓ Healthy" : slaPct >= 75 ? "⚠ Needs Attention" : "✗ Critical"}
          </span>
        </div>
        <div style={{ height: 10, background: "var(--bg)", borderRadius: 999, overflow: "hidden" }}>
          <div style={{
            height: "100%", borderRadius: 999,
            background: slaPct >= 90 ? "#22C55E" : slaPct >= 75 ? "#F59E0B" : "#F04848",
            width: `${slaPct}%`,
            transition: "width 0.8s ease",
          }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 12, color: "var(--ink3)" }}>
          <span>{success} resolved within SLA</span>
          <span>{breached} breached</span>
        </div>
      </div>

      {/* Technician SLA table */}
      {Object.keys(techSLA).length > 0 && (
        <div style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: 14,
          overflow: "hidden",
        }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>Technician SLA Breach Rate</div>
            <div style={{ fontSize: 11.5, color: "var(--ink3)", marginTop: 1 }}>Lower is better — top 5 technicians</div>
          </div>
          <div style={{ padding: "8px 20px 16px" }}>
            {Object.entries(techSLA).map(([name, pct]) => {
              const numPct = Number(pct);
              const barColor = numPct <= 10 ? "#22C55E" : numPct <= 25 ? "#F59E0B" : "#F04848";
              return (
                <div key={name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                  <div style={{ width: 140, fontSize: 13, fontWeight: 500, color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {name}
                  </div>
                  <div style={{ flex: 1, height: 6, background: "var(--bg)", borderRadius: 999, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${Math.min(numPct, 100)}%`, background: barColor, borderRadius: 999 }} />
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: barColor, fontFamily: "var(--mono)", minWidth: 44, textAlign: "right" }}>
                    {numPct}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}