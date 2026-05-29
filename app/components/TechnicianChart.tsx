"use client";

import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Cell,
} from "recharts";

const COLORS = ["#4F6EF7", "#22C55E", "#F59E0B", "#F04848", "#8B5CF6"];

function initials(name: string) {
  return name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "var(--surface)", border: "1px solid var(--border)",
        borderRadius: 10, padding: "10px 14px",
        fontSize: 13, color: "var(--ink)",
        boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
      }}>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
        <div style={{ color: "var(--ink3)" }}>
          Tickets: <b style={{ color: "var(--ink)" }}>{payload[0].value}</b>
        </div>
      </div>
    );
  }
  return null;
};

export default function TechnicianChart({ data }: any) {
  const chartData = Object.entries(data.top_technicians ?? {})
    .map(([name, tickets]) => ({ name, tickets: Number(tickets) }))
    .sort((a, b) => b.tickets - a.tickets);

  const maxTickets = Math.max(...chartData.map((d) => d.tickets), 1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Bar chart */}
      <div style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 14,
        overflow: "hidden",
      }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>Ticket Resolution by Technician</div>
          <div style={{ fontSize: 11.5, color: "var(--ink3)", marginTop: 1 }}>Top technicians by tickets resolved</div>
        </div>
        <div style={{ padding: 24 }}>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={chartData} barCategoryGap="35%">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: "var(--ink3)", fontSize: 12, fontFamily: "var(--font)" }}
                axisLine={false} tickLine={false}
              />
              <YAxis
                tick={{ fill: "var(--ink3)", fontSize: 12, fontFamily: "var(--mono)" }}
                axisLine={false} tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--accent-light)" }} />
              <Bar dataKey="tickets" radius={[6, 6, 0, 0]}>
                {chartData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Ranked list */}
      <div style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 14,
        overflow: "hidden",
      }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)" }}>Technician Leaderboard</div>
          <div style={{ fontSize: 11.5, color: "var(--ink3)", marginTop: 1 }}>Ranked by total tickets resolved</div>
        </div>
        <div style={{ padding: "8px 20px 16px" }}>
          {chartData.map((tech, i) => {
            const pct = Math.round((tech.tickets / maxTickets) * 100);
            const color = COLORS[i % COLORS.length];
            return (
              <div key={tech.name} style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "10px 0", borderBottom: "1px solid var(--border)",
              }}>
                {/* Rank */}
                <div style={{
                  width: 22, height: 22, borderRadius: "50%",
                  background: i === 0 ? "#FFD700" : i === 1 ? "#C0C0C0" : i === 2 ? "#CD7F32" : "var(--bg)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 700,
                  color: i < 3 ? "#fff" : "var(--ink3)",
                  flexShrink: 0,
                }}>
                  {i + 1}
                </div>
                {/* Avatar */}
                <div style={{
                  width: 34, height: 34, borderRadius: "50%",
                  background: color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700, color: "#fff", flexShrink: 0,
                }}>
                  {initials(tech.name)}
                </div>
                {/* Name + bar */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)", marginBottom: 5 }}>{tech.name}</div>
                  <div style={{ height: 5, background: "var(--bg)", borderRadius: 999, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 999 }} />
                  </div>
                </div>
                {/* Count */}
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)", fontFamily: "var(--mono)", minWidth: 32, textAlign: "right" }}>
                  {tech.tickets}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}