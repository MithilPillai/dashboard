"use client";
import { useState } from "react";

const WEEK_DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const MONTH_ORDER = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function getHeatColor(value: number, max: number): string {
  const r = max > 0 ? value / max : 0;
  if (r === 0) return "var(--bg)";
  if (r < 0.2) return "#DBEAFE";
  if (r < 0.4) return "#93C5FD";
  if (r < 0.6) return "#3B82F6";
  if (r < 0.8) return "#1D4ED8";
  return "#1E3A8A";
}

function getTextColor(value: number, max: number): string {
  return (max > 0 ? value / max : 0) >= 0.4 ? "#fff" : "var(--ink)";
}

type ViewType = "daily" | "weekly" | "monthly";

// "5–11 Jan"     → ["5–11", "Jan"]
// "29 Dec–4 Jan" → ["29 Dec", "–4 Jan"]
function splitWeekLabel(label: string): [string, string] {
  const parts = label.split(" ");
  if (parts.length === 2) return [parts[0], parts[1]];
  if (parts.length >= 3) return [parts[0] + " " + parts[1], parts.slice(2).join(" ")];
  return [label, ""];
}

export default function HeatmapSection({ data }: { data?: any }) {
  const [view, setView] = useState<ViewType>("daily");

  const raw: Record<string, any>[] =
    view === "daily"   ? (data?.heatmap_daily  ?? data?.heatmap_data ?? []) :
    view === "weekly"  ? (data?.heatmap_weekly  ?? []) :
                         (data?.heatmap_monthly ?? []);

  // ── Axis labels ─────────────────────────────────────────────────
  let axisLabels: string[] = [];

  if (view === "daily") {
    axisLabels = WEEK_DAYS;
  } else if (view === "weekly") {
    // API returns sorted list of "5–11 Jan" style labels
    axisLabels = data?.heatmap_week_labels?.length
      ? data.heatmap_week_labels
      : [...new Set(raw.map(r => r.week as string))];
  } else {
    axisLabels = data?.heatmap_month_labels?.length
      ? data.heatmap_month_labels
      : [...new Set(raw.map(r => r.month as string))].sort((a, b) => {
          const [ma, ya] = a.split(" "); const [mb, yb] = b.split(" ");
          return Number(ya) - Number(yb) || MONTH_ORDER.indexOf(ma) - MONTH_ORDER.indexOf(mb);
        });
  }

  // ── Totals per label ────────────────────────────────────────────
  const totals: Record<string, number> = {};
  axisLabels.forEach(l => (totals[l] = 0));

  const getKey = (row: Record<string, any>): string =>
    view === "daily"   ? String(row.day ?? "").slice(0, 3) :
    view === "weekly"  ? (row.week as string) :
                         (row.month as string);

  raw.forEach(row => {
    const k = getKey(row);
    if (k in totals) totals[k] += Number(row.count ?? 0);
  });

  // Demo fallback
  const hasDemoData = raw.length === 0;
  if (hasDemoData && view === "daily")
    Object.assign(totals, { Mon:120, Tue:180, Wed:90, Thu:220, Fri:300, Sat:70, Sun:40 });

  const maxVal = Math.max(...Object.values(totals), 1);
  const priorities = [...new Set(raw.map(r => r.Priority))].filter(Boolean).sort();

  function getCount(label: string, priority: string): number {
    return raw.find(r => getKey(r) === label && r.Priority === priority)?.count ?? 0;
  }

  const tileCount = axisLabels.length;
  // For weekly, scroll horizontally; daily/monthly wrap in grid
  const isScrollable = view === "weekly" && tileCount > 8;

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>

      {/* ── Filter tabs ── */}
      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
        {(["daily","weekly","monthly"] as ViewType[]).map(v => (
          <button key={v} onClick={() => setView(v)} style={{
            padding:"7px 18px", borderRadius:9,
            border: view===v ? "none" : "1px solid var(--border)",
            fontSize:13, fontWeight:600, cursor:"pointer",
            background: view===v ? "var(--accent)" : "var(--surface)",
            color: view===v ? "#fff" : "var(--ink2)",
            fontFamily:"var(--font)", transition:"all 0.15s",
          }}>
            {v.charAt(0).toUpperCase() + v.slice(1)}
          </button>
        ))}
        <span style={{ marginLeft:"auto", fontSize:12, color:"var(--ink3)" }}>
          {hasDemoData
            ? "Demo data — upload a file to see real data"
            : view === "weekly" ? `${tileCount} weeks · scroll to see all`
            : view === "monthly" ? `${tileCount} months`
            : "Day of week"}
        </span>
      </div>

      {/* ── Heatmap tiles ── */}
      <div style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:14, overflow:"hidden" }}>
        <div style={{ padding:"16px 20px", borderBottom:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <div style={{ fontSize:13, fontWeight:600, color:"var(--ink)" }}>
              {view === "daily" ? "Daily Ticket Volume"
                : view === "weekly" ? "Weekly Ticket Volume"
                : "Monthly Ticket Volume"}
            </div>
            <div style={{ fontSize:11.5, color:"var(--ink3)", marginTop:1 }}>
              {view === "daily" ? "Tickets per day of week"
                : view === "weekly" ? "Each tile = one calendar week (Mon–Sun)"
                : "Tickets per calendar month"}
            </div>
          </div>
          {/* Legend */}
          <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:11, color:"var(--ink3)" }}>
            <span>Low</span>
            {["#DBEAFE","#93C5FD","#3B82F6","#1D4ED8","#1E3A8A"].map(c => (
              <div key={c} style={{ width:16, height:16, borderRadius:4, background:c }}/>
            ))}
            <span>High</span>
          </div>
        </div>

        <div style={{ padding:24, overflowX: isScrollable ? "auto" : "visible" }}>
          <div style={{
            display:"grid",
            gridTemplateColumns: isScrollable
              ? `repeat(${tileCount}, 80px)`       // fixed width tiles, scroll
              : view === "monthly"
                ? "repeat(auto-fill, minmax(90px, 1fr))"
                : "repeat(7, 1fr)",                // daily always 7 cols
            gap:12,
          }}>
            {axisLabels.map(label => {
              const val = totals[label] ?? 0;
              const [line1, line2] = view === "weekly"
                ? splitWeekLabel(label)
                : view === "monthly"
                  ? [label.split(" ")[0], label.split(" ")[1] ?? ""]
                  : [label, ""];

              return (
                <div key={label} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
                  <div style={{
                    width:"100%", aspectRatio:"1",
                    borderRadius:10,
                    background:getHeatColor(val, maxVal),
                    display:"flex", flexDirection:"column",
                    alignItems:"center", justifyContent:"center", gap:1,
                  }}>
                    <span style={{
                      fontSize: view === "weekly" ? 15 : 20,
                      fontWeight:700, fontFamily:"var(--mono)",
                      color:getTextColor(val, maxVal), lineHeight:1,
                    }}>
                      {val}
                    </span>
                  </div>
                  {/* Label below tile */}
                  <div style={{ textAlign:"center", lineHeight:1.2 }}>
                    <div style={{ fontSize: view==="weekly" ? 11 : 12, fontWeight:600, color:"var(--ink2)" }}>{line1}</div>
                    {line2 && <div style={{ fontSize:10, color:"var(--ink3)", marginTop:1 }}>{line2}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Priority breakdown table ── */}
      {priorities.length > 0 && (
        <div style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:14, overflow:"hidden" }}>
          <div style={{ padding:"16px 20px", borderBottom:"1px solid var(--border)" }}>
            <div style={{ fontSize:13, fontWeight:600, color:"var(--ink)" }}>Priority Breakdown</div>
            <div style={{ fontSize:11.5, color:"var(--ink3)", marginTop:1 }}>
              {view === "weekly"
                ? "Each column = one calendar week (Mon–Sun)"
                : view === "monthly" ? "Counts per priority per month"
                : "Counts per priority per day"}
            </div>
          </div>
          <div style={{ padding:20, overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12.5 }}>
              <thead>
                <tr>
                  <th style={{ textAlign:"left", padding:"8px 12px", color:"var(--ink3)", fontWeight:600, whiteSpace:"nowrap" }}>
                    Priority
                  </th>
                  {axisLabels.map(l => {
                    const [l1, l2] = view === "weekly"
                      ? splitWeekLabel(l)
                      : view === "monthly"
                        ? [l.split(" ")[0], l.split(" ")[1] ?? ""]
                        : [l, ""];
                    return (
                      <th key={l} style={{ textAlign:"center", padding:"8px 10px", color:"var(--ink3)", fontWeight:600, whiteSpace:"nowrap" }}>
                        <div style={{ fontSize:11.5 }}>{l1}</div>
                        {l2 && <div style={{ fontSize:10, fontWeight:400, marginTop:1 }}>{l2}</div>}
                      </th>
                    );
                  })}
                  <th style={{ textAlign:"right", padding:"8px 12px", color:"var(--ink3)", fontWeight:600 }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {priorities.map(priority => {
                  const rowTotal = axisLabels.reduce((s, l) => s + getCount(l, priority), 0);
                  return (
                    <tr key={priority} style={{ borderTop:"1px solid var(--border)" }}>
                      <td style={{ padding:"10px 12px", fontWeight:600, color:"var(--ink)", whiteSpace:"nowrap" }}>
                        {priority}
                      </td>
                      {axisLabels.map(label => {
                        const count = getCount(label, priority);
                        return (
                          <td key={label} style={{ textAlign:"center", padding:"8px 10px" }}>
                            <span style={{
                              display:"inline-block",
                              background: count > 0 ? getHeatColor(count, maxVal) : "transparent",
                              color: count > 0 ? getTextColor(count, maxVal) : "var(--ink3)",
                              borderRadius:6, padding:"3px 8px",
                              fontFamily:"var(--mono)", fontWeight:500, fontSize:12, minWidth:32,
                            }}>
                              {count || "—"}
                            </span>
                          </td>
                        );
                      })}
                      <td style={{ textAlign:"right", padding:"10px 12px", fontWeight:700, color:"var(--ink)", fontFamily:"var(--mono)", fontSize:12.5 }}>
                        {rowTotal}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}