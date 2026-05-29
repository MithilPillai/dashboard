interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  handleUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  activePage: string;
}

const pageTitles: Record<string, string> = {
  overview:    "Overview Dashboard",
  heatmaps:    "Ticket Heatmaps",
  sla:         "SLA Tracker",
  technicians: "Technician Performance",
  insights:    "AI Insights",
};

export default function Header({ darkMode, setDarkMode, handleUpload, activePage }: HeaderProps) {
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
  });

  return (
    <header style={{
      background: "var(--surface)",
      borderBottom: "1px solid var(--border)",
      padding: "0 28px",
      height: 60,
      display: "flex", alignItems: "center", gap: 16,
      position: "sticky", top: 0, zIndex: 10,
    }}>
      {/* Title */}
      <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.3px", flex: 1, color: "var(--ink)" }}>
        {pageTitles[activePage] ?? "Dashboard"}
      </div>

      {/* Date */}
      <span style={{ fontSize: 12.5, color: "var(--ink3)", fontFamily: "var(--mono)" }}>
        {today}
      </span>

      {/* Upload */}
      <label style={{
        display: "flex", alignItems: "center", gap: 7,
        background: "var(--accent)", color: "#fff",
        border: "none", borderRadius: 9,
        padding: "8px 16px", fontSize: 13, fontWeight: 600,
        cursor: "pointer", fontFamily: "var(--font)",
        transition: "all 0.15s",
      }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLLabelElement).style.background = "var(--accent-hover)";
          (e.currentTarget as HTMLLabelElement).style.transform = "translateY(-1px)";
          (e.currentTarget as HTMLLabelElement).style.boxShadow = "0 4px 14px rgba(79,110,247,0.3)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLLabelElement).style.background = "var(--accent)";
          (e.currentTarget as HTMLLabelElement).style.transform = "none";
          (e.currentTarget as HTMLLabelElement).style.boxShadow = "none";
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        Upload Report
        <input type="file" accept=".xls,.xlsx" onChange={handleUpload} style={{ display: "none" }} />
      </label>

      {/* Dark mode toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        title="Toggle dark mode"
        style={{
          width: 34, height: 34, borderRadius: 9,
          border: "1px solid var(--border)",
          background: "var(--surface)",
          cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.15s",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "var(--bg)")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "var(--surface)")}
      >
        {darkMode ? (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--ink2)" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        ) : (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--ink2)" strokeWidth="1.8" strokeLinecap="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        )}
      </button>
    </header>
  );
}