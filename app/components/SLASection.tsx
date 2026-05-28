export default function SLASection({
  data,
}: any) {

  return (

    <div className="bg-white text-black rounded-2xl shadow p-8">

      <h2 className="text-3xl font-bold mb-8">
        SLA Reports
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-red-100 rounded-2xl p-6">

          <h3 className="text-xl font-bold">
            SLA Breaches
          </h3>

          <p className="text-5xl font-bold mt-4">
            {data.sla_breached_tickets}
          </p>

        </div>

        <div className="bg-green-100 rounded-2xl p-6">

          <h3 className="text-xl font-bold">
            SLA Success
          </h3>

          <p className="text-5xl font-bold mt-4">
            {data.total_tickets -
              data.sla_breached_tickets}
          </p>

        </div>

        <div className="bg-blue-100 rounded-2xl p-6">

          <h3 className="text-xl font-bold">
            SLA %
          </h3>

          <p className="text-5xl font-bold mt-4">
            {(
              ((data.total_tickets -
                data.sla_breached_tickets) /
                data.total_tickets) *
              100
            ).toFixed(1)}
            %
          </p>

        </div>

      </div>

    </div>
  );
}