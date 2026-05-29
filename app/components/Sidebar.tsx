interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  darkMode: boolean;
}

const navGroups = [
  {
    label: "Main",
    items: [
      {
        id: "overview",
        label: "Overview",
        badge: null,
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
        ),
      },
      {
        id: "heatmaps",
        label: "Heatmaps",
        badge: { text: "New", type: "warn" },
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M3 9h18M9 21V9" />
          </svg>
        ),
      },
      {
        id: "sla",
        label: "SLA Tracker",
        badge: { text: "!", type: "danger" },
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        ),
      },
    ],
  },
  {
    label: "Reports",
    items: [
      {
        id: "technicians",
        label: "Technicians",
        badge: null,
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        ),
      },
      {
        id: "insights",
        label: "AI Insights",
        badge: null,
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
        ),
      },
    ],
  },
];

export default function Sidebar({ activePage, setActivePage, darkMode }: SidebarProps) {
  return (
    <aside style={{
      width: 220,
      background: "var(--surface)",
      borderRight: "1px solid var(--border)",
      display: "flex",
      flexDirection: "column",
      padding: "20px 0",
      flexShrink: 0,
      position: "sticky",
      top: 0,
      height: "100vh",
    }}>
      {/* Brand */}
      <div style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "0 20px 24px",
        borderBottom: "1px solid var(--border)",
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 9,
          background: "var(--accent)",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.3px", color: "var(--ink)" }}>ServiceDesk</div>
          <div style={{ fontSize: 11, color: "var(--ink3)" }}>Analytics Suite</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: "16px 12px", flex: 1, display: "flex", flexDirection: "column", gap: 2, overflowY: "auto" }}>
        {navGroups.map((group) => (
          <div key={group.label}>
            <div style={{
              fontSize: 10, fontWeight: 600,
              letterSpacing: "0.08em", textTransform: "uppercase",
              color: "var(--ink3)", padding: "10px 8px 6px",
            }}>
              {group.label}
            </div>
            {group.items.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "9px 12px", borderRadius: 10,
                    fontSize: 13.5, fontWeight: 500,
                    color: isActive ? "var(--accent)" : "var(--ink2)",
                    background: isActive ? "var(--accent-light)" : "transparent",
                    border: "none", width: "100%", textAlign: "left",
                    cursor: "pointer", transition: "all 0.15s",
                    fontFamily: "var(--font)",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLButtonElement).style.background = "var(--bg)";
                      (e.currentTarget as HTMLButtonElement).style.color = "var(--ink)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                      (e.currentTarget as HTMLButtonElement).style.color = "var(--ink2)";
                    }
                  }}
                >
                  <span style={{ opacity: isActive ? 1 : 0.7, display: "flex", flexShrink: 0 }}>
                    {item.icon}
                  </span>
                  {item.label}
                  {item.badge && (
                    <span style={{
                      marginLeft: "auto",
                      fontSize: 11, fontWeight: 600,
                      background: item.badge.type === "danger" ? "var(--danger)" : "var(--warning)",
                      color: "#fff",
                      borderRadius: 20, padding: "1px 7px",
                    }}>
                      {item.badge.text}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div style={{
        padding: "16px 20px",
        borderTop: "1px solid var(--border)",
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: "50%",
          background: "linear-gradient(135deg, #4F6EF7, #8B5CF6)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 12, fontWeight: 600, color: "#fff", flexShrink: 0,
        }}>
          AD
        </div>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--ink)" }}>Admin</div>
          <div style={{ fontSize: 11, color: "var(--ink3)" }}>ITSM Manager</div>
        </div>
      </div>
    </aside>
  );
}