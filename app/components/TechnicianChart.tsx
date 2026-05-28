"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function TechnicianChart({
  data,
}: any) {

  const chartData = Object.entries(
    data.top_technicians
  ).map(([name, tickets]) => ({
    name,
    tickets,
  }));

  return (

    <div className="bg-white text-black rounded-2xl shadow p-8">

      <h2 className="text-3xl font-bold mb-8">
        Technician Performance
      </h2>

      <div style={{ width: "100%", height: 500 }}>

        <ResponsiveContainer>

          <BarChart data={chartData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="tickets"
              fill="#2563eb"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}