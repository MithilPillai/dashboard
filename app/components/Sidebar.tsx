interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  darkMode: boolean;
}

export default function Sidebar({
  activePage,
  setActivePage,
  darkMode,
}: SidebarProps) {
  const menuItems = ["overview", "heatmaps", "sla", "technicians", "insights"];
  return (
    <div
      className={`w-72 min-h-screen p-6 ${
        darkMode ? "bg-gray-950 text-white" : "bg-white text-black"
      } shadow-xl`}
    >
      <h1 className="text-3xl font-bold mb-10">AI Dashboard</h1>
      <div className="space-y-4">
        {menuItems.map((item) => (
          <div
            key={item}
            onClick={() => setActivePage(item)}
            className={`p-4 rounded-xl cursor-pointer capitalize ${
              activePage === item
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-200"
            }`}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}