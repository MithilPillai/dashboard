"use client";

export default function AIInsights({ data }: any) {
  const topCategory = Object.keys(data.top_categories ?? {})[0] ?? "Unknown";
  const topTech = Object.keys(data.top_technicians ?? {})[0] ?? "Unknown";
  const slaPct = data.total_tickets
    ? (((data.total_tickets - data.sla_breached_tickets) / data.total_tickets) * 100).toFixed(1)
    : null;

  const insights = [
    {
      type: "Concentration Alert",
      accentColor: "#4F6EF7",
      bgColor: "#EEF1FF",
      iconColor: "#4F6EF7",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4F6EF7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      ),
      title: "Highest Ticket Category Detected",
      body: `The "${topCategory}" category is your highest-volume issue type. Consider allocating dedicated resources or creating automation rules to handle this category faster.`,
      tag: "Insight",
    },
    {
      type: "SLA Risk",
      accentColor: "#F04848",
      bgColor: "#FFF0F0",
      iconColor: "#F04848",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F04848" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
      title: "SLA Breach Rate Requires Action",
      body: `With ${data.sla_breached_tickets ?? 0} SLA breaches out of ${data.total_tickets ?? 0} total tickets${slaPct ? ` (${slaPct}% success rate)` : ""}, workflow optimization and triage improvements are recommended to reduce overdue tickets.`,
      tag: "Recommendation",
    },
    {
      type: "Performance",
      accentColor: "#22C55E",
      bgColor: "#F0FDF4",
      iconColor: "#22C55E",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      ),
      title: "Top Technician Efficiency",
      body: `${topTech} is your highest-performing technician. Review their workflows and ticket-handling patterns to develop team-wide best practices and training materials.`,
      tag: "Analysis",
    },
    {
      type: "MTTR Insight",
      accentColor: "#F59E0B",
      bgColor: "#FFFBEB",
      iconColor: "#F59E0B",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
        </svg>
      ),
      title: "Mean Time to Resolution",
      body: `Average MTTR is ${data.average_mttr_hours ?? "—"} hours. ${
        Number(data.average_mttr_hours) > 8
          ? "This is above recommended thresholds. Focus on first-response time and ticket routing efficiency."
          : "This is within an acceptable range. Continue monitoring for increases during peak periods."
      }`,
      tag: "Metric",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Header */}
      <div style={{
        background: "var(--ink)",
        borderRadius: 14,
        padding: "24px 28px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", right: -40, top: -40,
          width: 220, height: 220, borderRadius: "50%",
          background: "rgba(79,110,247,0.15)",
          pointerEvents: "none",
        }} />
        <div style={{
          fontSize: 10, fontWeight: 600, letterSpacing: "0.1em",
          textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 8,
        }}>
          AI-Powered Analysis
        </div>
        <div style={{ fontSize: 22, fontWeight: 600, color: "#fff", marginBottom: 8 }}>
          Intelligent ITSM Insights
        </div>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.6, maxWidth: 560 }}>
          AI has analysed your ManageEngine data and generated the following recommendations
          based on ticket patterns, SLA performance, and technician activity.
        </div>
      </div>

      {/* Insight cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {insights.map((item) => (
          <div key={item.type} style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            padding: 22,
            position: "relative", overflow: "hidden",
          }}>
            {/* Left accent bar */}
            <div style={{
              position: "absolute", left: 0, top: 0, bottom: 0,
              width: 3, background: item.accentColor,
              borderRadius: "14px 0 0 14px",
            }} />
            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 11,
                background: item.bgColor, flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {item.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--ink)" }}>{item.title}</div>
                  <span style={{
                    fontSize: 10.5, fontWeight: 600, padding: "2px 8px",
                    borderRadius: 20, background: item.bgColor, color: item.accentColor,
                  }}>
                    {item.tag}
                  </span>
                </div>
                <div style={{ fontSize: 13, color: "var(--ink3)", lineHeight: 1.65 }}>{item.body}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}