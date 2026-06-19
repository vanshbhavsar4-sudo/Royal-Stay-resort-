import { motion } from "framer-motion";
import {
  FaHotel,
  FaBed,
  FaUsers,
  FaCalendarCheck,
  FaCog,
} from "react-icons/fa";

export default function AdminDashboard() {
  const stats = [
    {
      title: "Total Rooms",
      value: "150",
      icon: <FaBed />,
    },
    {
      title: "Bookings",
      value: "124",
      icon: <FaCalendarCheck />,
    },
    {
      title: "Guests",
      value: "5,420",
      icon: <FaUsers />,
    },
    {
      title: "Revenue",
      value: "₹12.5L",
      icon: <FaHotel />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">

      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 border-r border-slate-800 p-6">

        <h1 className="text-3xl font-bold text-yellow-400 mb-10">
          ♛ Royal Stay
        </h1>

        <div className="space-y-4">

          <div className="bg-yellow-500 text-black p-4 rounded-xl font-semibold">
            Dashboard
          </div>

          <div className="hover:bg-slate-800 p-4 rounded-xl cursor-pointer">
            Rooms
          </div>

          <div className="hover:bg-slate-800 p-4 rounded-xl cursor-pointer">
            Bookings
          </div>

          <div className="hover:bg-slate-800 p-4 rounded-xl cursor-pointer">
            Facilities
          </div>

          <div className="hover:bg-slate-800 p-4 rounded-xl cursor-pointer">
            Gallery
          </div>

          <div className="hover:bg-slate-800 p-4 rounded-xl cursor-pointer">
            Settings
          </div>

        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">

        {/* Header Banner */}
        <motion.div
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl mb-10"
        >
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600"
            alt="Hotel"
            className="h-72 w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50 flex items-center">
            <div className="p-8">
              <h2 className="text-5xl font-bold">
                Welcome Admin
              </h2>

              <p className="mt-3 text-gray-200">
                Manage your luxury hotel efficiently.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-10">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{
                scale: 1.05,
                y: -5,
              }}
              className="
                bg-slate-900
                p-6
                rounded-2xl
                border
                border-slate-800
                hover:border-yellow-400
              "
            >
              <div className="text-4xl text-yellow-400 mb-4">
                {item.icon}
              </div>

              <p className="text-gray-400">
                {item.title}
              </p>

              <h3 className="text-3xl font-bold mt-2">
                {item.value}
              </h3>
            </motion.div>
          ))}

        </div>

        {/* Recent Bookings */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-slate-900 rounded-3xl p-6 mb-10"
        >
          <h3 className="text-2xl font-bold text-yellow-400 mb-6">
            Recent Bookings
          </h3>

          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-slate-700">
                <th className="pb-4">Guest</th>
                <th className="pb-4">Room</th>
                <th className="pb-4">Date</th>
                <th className="pb-4">Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="py-4">John Smith</td>
                <td>Deluxe Room</td>
                <td>12 Jun 2026</td>
                <td className="text-green-400">Confirmed</td>
              </tr>

              <tr>
                <td className="py-4">Sarah Lee</td>
                <td>Executive Suite</td>
                <td>14 Jun 2026</td>
                <td className="text-yellow-400">Pending</td>
              </tr>

              <tr>
                <td className="py-4">Michael Brown</td>
                <td>Presidential Suite</td>
                <td>15 Jun 2026</td>
                <td className="text-green-400">Confirmed</td>
              </tr>
            </tbody>
          </table>
        </motion.div>

        {/* Settings Card */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-slate-900 rounded-3xl p-6"
        >
          <div className="flex items-center gap-4">
            <FaCog className="text-yellow-400 text-3xl" />

            <div>
              <h3 className="text-xl font-bold">
                Hotel Settings
              </h3>

              <p className="text-gray-400">
                Update hotel details, prices, and facilities.
              </p>
            </div>
          </div>
        </motion.div>

      </main>
    </div>
  );
}