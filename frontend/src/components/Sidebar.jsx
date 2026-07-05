import {
  FaHome,
  FaTasks,
  FaServer,
  FaUsers,
  FaClipboardList,
  FaCog,
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-slate-900 text-white p-6 flex flex-col justify-between border-r border-slate-700">

      <div>

        <h2 className="text-2xl font-bold mb-10">
          📊 Scheduler
        </h2>

        <ul className="space-y-4">

          <li className="flex items-center gap-3 p-3 rounded-xl bg-purple-600 cursor-pointer">
            <FaHome />
            Dashboard
          </li>

          <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 cursor-pointer">
            <FaTasks />
            Jobs
          </li>

          <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 cursor-pointer">
            <FaServer />
            Queues
          </li>

          <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 cursor-pointer">
            <FaUsers />
            Workers
          </li>

          <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 cursor-pointer">
            <FaClipboardList />
            Logs
          </li>

          <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 cursor-pointer">
            <FaCog />
            Settings
          </li>

        </ul>

      </div>

      <div className="border-t border-slate-700 pt-4">

        <p className="font-semibold">Adhira</p>

        <p className="text-sm text-gray-400">
          Administrator
        </p>

      </div>

    </div>
  );
}