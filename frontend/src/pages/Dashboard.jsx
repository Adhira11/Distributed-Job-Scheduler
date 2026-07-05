import { useEffect, useState } from "react";
import {
  FaClipboardList,
  FaCheckCircle,
  FaClock,
  FaUsers,
} from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import JobsTable from "../components/JobsTable";
import WorkersTable from "../components/WorkersTable";
import QueueTable from "../components/QueueTable";
import SystemChart from "../components/SystemChart";

import api from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    api
      .get("/dashboard", {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      })
      .then((res) => setStats(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="flex bg-[#050B18] min-h-screen">

      <Sidebar />

      <div className="flex-1 p-10">

        <Navbar />

        {/* Statistics Cards */}

        <div className="grid grid-cols-4 gap-6 mt-8">

          <StatCard
            title="Total Jobs"
            value={stats.totalJobs || 0}
            icon={<FaClipboardList />}
            color="#5B3DF5"
          />

          <StatCard
            title="Completed"
            value={stats.completedJobs || 0}
            icon={<FaCheckCircle />}
            color="#16A34A"
          />

          <StatCard
            title="Queued"
            value={stats.queuedJobs || 0}
            icon={<FaClock />}
            color="#EA7A00"
          />

          <StatCard
            title="Workers"
            value={stats.totalWorkers || 0}
            icon={<FaUsers />}
            color="#0EA5E9"
          />

        </div>

        {/* Bottom Section */}

        <div className="grid grid-cols-2 gap-6 mt-8">

          <JobsTable />

          <WorkersTable />

          <QueueTable />

          <SystemChart />

        </div>

      </div>

    </div>
  );
}