import { FaBell } from "react-icons/fa";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center mb-8">

      <div>

        <h1 className="text-4xl font-bold text-white">
          Dashboard
        </h1>

        <p className="text-gray-400 mt-2">
          Overview of your distributed job scheduler
        </p>

      </div>

      <div className="flex items-center gap-6">

        <FaBell
          className="text-gray-300 text-2xl cursor-pointer hover:text-white"
        />

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center text-xl font-bold">

            A

          </div>

          <div>

            <h4 className="text-white font-semibold">

              Adhira

            </h4>

            <p className="text-gray-400 text-sm">

              Administrator

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}