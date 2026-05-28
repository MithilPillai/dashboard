import { motion } from "framer-motion";
export default function KPICards({ data }: any) {
  const cards = [
    { title: "Total Tickets", value: data.total_tickets },
    { title: "Average MTTR", value: `${data.average_mttr_hours} hrs` },
    { title: "SLA Breaches", value: data.sla_breached_tickets },
    {
      title: "Top Category",
      value: Object.keys(data.top_categories)[0],
    },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      {cards.map((card, index) => (
        <motion.div
          key={index}
          whileHover={{ scale: 1.03 }}
          className="bg-white text-black rounded-2xl shadow p-6"
        >
          <h2 className="text-gray-500">{card.title}</h2>
          <p className="text-4xl font-bold mt-3">{card.value}</p>
        </motion.div>
      ))}
    </div>
  );
}