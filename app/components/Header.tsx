interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  handleUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
}
export default function Header({
  darkMode,
  setDarkMode,
  handleUpload,
}: HeaderProps) {
  return (
    <>
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-5xl font-bold">
            AI-based ITSM Analytics Dashboard
          </h1>
          <p className="mt-2 text-gray-500">
            Upload ManageEngine Excel reports
          </p>
        </div>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-blue-600 text-white px-5 py-3 rounded-xl"
        >
          Toggle Dark Mode
        </button>
      </div>
      <div className="mb-8">
        <input
          type="file"
          accept=".xls,.xlsx"
          onChange={handleUpload}
          className="bg-white text-black p-4 rounded-xl shadow"
        />
      </div>
    </>
  );
}