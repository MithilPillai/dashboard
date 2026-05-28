export default function AIInsights({
  data,
}: any) {

  return (

    <div className="space-y-6">

      <div className="bg-blue-100 rounded-2xl p-8">

        <h2 className="text-2xl font-bold mb-4">
          AI Insight
        </h2>

        <p className="text-lg">
          Highest ticket concentration detected in
          {" "}
          <span className="font-bold">
            {Object.keys(data.top_categories)[0]}
          </span>
          {" "}
          category.
        </p>

      </div>

      <div className="bg-red-100 rounded-2xl p-8">

        <h2 className="text-2xl font-bold mb-4">
          AI Recommendation
        </h2>

        <p className="text-lg">
          SLA breaches are significantly high.
          Workflow optimization recommended.
        </p>

      </div>

      <div className="bg-green-100 rounded-2xl p-8">

        <h2 className="text-2xl font-bold mb-4">
          AI Technician Analysis
        </h2>

        <p className="text-lg">
          Top technicians are maintaining strong
          ticket resolution efficiency.
        </p>

      </div>

    </div>
  );
}