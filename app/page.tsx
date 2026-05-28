"use client";

import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import KPICards from "./components/KPICards";
import HeatmapSection from "./components/HeatmapSection";
import SLASection from "./components/SLASection";
import TechnicianChart from "./components/TechnicianChart";
import AIInsights from "./components/AIInsights";

export default function Home() {

  const [data, setData] = useState<any>(null);

  const [loading, setLoading] = useState(false);

  const [darkMode, setDarkMode] =
    useState(false);

  const [activePage, setActivePage] =
    useState("overview");

  const handleUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = event.target.files?.[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);

    setLoading(true);

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      console.log(result);

      setData(result);

    } catch (error) {

      console.error(error);

    }

    setLoading(false);
  };

  return (

    <div className="flex">

      {/* SIDEBAR */}

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        darkMode={darkMode}
      />

      {/* MAIN CONTENT */}

      <div
        className={`flex-1 min-h-screen p-10 transition-all duration-300 ${
          darkMode
            ? "bg-gray-900 text-white"
            : "bg-gray-100 text-black"
        }`}
      >

        {/* HEADER */}

        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          handleUpload={handleUpload}
        />

        {/* LOADING */}

        {loading && (

          <div className="bg-white text-black rounded-2xl shadow p-6">

            <p className="text-lg font-semibold">
              Analyzing Excel Report...
            </p>

          </div>

        )}

        {/* OVERVIEW */}

        {data &&
          activePage === "overview" && (

          <div className="space-y-8">

            {/* EXECUTIVE SUMMARY */}

            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-8 shadow-xl">

              <h2 className="text-3xl font-bold mb-4">
                Executive Summary
              </h2>

              <p className="text-lg leading-8">

                Total tickets processed are
                <span className="font-bold">
                  {" "} {data.total_tickets}
                </span>.

                Average MTTR is
                <span className="font-bold">
                  {" "} {data.average_mttr_hours} hours
                </span>.

                SLA breaches are currently
                <span className="font-bold">
                  {" "} {data.sla_breached_tickets}
                </span>.

                Top issue category is
                <span className="font-bold">
                  {" "}
                  {Object.keys(
                    data.top_categories
                  )[0]}
                </span>.

              </p>

            </div>

            {/* KPI CARDS */}

            <KPICards data={data} />

          </div>

        )}

        {/* HEATMAPS */}

        {data &&
          activePage === "heatmaps" && (

          <HeatmapSection />

        )}

        {/* SLA */}

        {data &&
          activePage === "sla" && (

          <SLASection data={data} />

        )}

        {/* TECHNICIANS */}

        {data &&
          activePage === "technicians" && (

          <TechnicianChart data={data} />

        )}

        {/* AI INSIGHTS */}

        {data &&
          activePage === "insights" && (

          <AIInsights data={data} />

        )}

        {/* NO DATA STATE */}

        {!data && !loading && (

          <div className="bg-white text-black rounded-2xl shadow p-12 text-center mt-10">

            <h2 className="text-3xl font-bold mb-4">
              Upload Excel Report
            </h2>

            <p className="text-gray-500 text-lg">
              Upload your ManageEngine Excel file
              to generate AI-powered analytics,
              SLA reports, MTTR insights,
              technician performance,
              heatmaps, and executive reports.
            </p>

          </div>

        )}

      </div>

    </div>

  );
}