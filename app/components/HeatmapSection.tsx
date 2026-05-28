export default function HeatmapSection() {

  const dailyData = [
    { day: "Mon", value: 120 },
    { day: "Tue", value: 180 },
    { day: "Wed", value: 90 },
    { day: "Thu", value: 220 },
    { day: "Fri", value: 300 },
    { day: "Sat", value: 70 },
    { day: "Sun", value: 40 },
  ];

  return (

    <div className="bg-white text-black rounded-2xl shadow p-8">

      <h2 className="text-3xl font-bold mb-8">
        Ticket Heatmap
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">

        {dailyData.map((item, index) => (

          <div
            key={index}
            className="bg-red-100 rounded-xl p-6 text-center"
          >

            <h3 className="text-xl font-bold">
              {item.day}
            </h3>

            <p className="text-4xl font-bold mt-4">
              {item.value}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}