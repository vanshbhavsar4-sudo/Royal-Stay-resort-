import { motion } from "framer-motion";

export default function Booking() {
  return (
    <section
      id="booking"
      className="bg-slate-950 text-white py-24 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-yellow-400">
            Reserve Your Luxury Stay
          </h2>

          <p className="text-gray-300 mt-4">
            Book your dream vacation and experience world-class hospitality.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Animated Image */}
          <motion.div
            initial={{ opacity: 0, x: -150 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            animate={{
              y: [0, -15, 0],
            }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200"
              alt="Luxury Hotel"
              className="
                rounded-3xl
                shadow-2xl
                w-full
                h-[600px]
                object-cover
                hover:scale-105
                transition
                duration-700
              "
            />

            {/* Floating Badge */}
            <div
              className="
                absolute
                bottom-6
                left-6
                bg-yellow-500
                text-black
                px-6
                py-4
                rounded-xl
                font-bold
                shadow-xl
              "
            >
              ⭐ 5-Star Luxury Resort
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 150 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="
              bg-slate-900
              p-8
              rounded-3xl
              shadow-2xl
              border
              border-yellow-500/20
            "
          >
            <h3 className="text-3xl font-bold text-yellow-400 mb-8">
              Booking Form
            </h3>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Full Name"
                className="
                  w-full
                  p-4
                  rounded-xl
                  bg-slate-800
                  focus:outline-none
                  focus:ring-2
                  focus:ring-yellow-500
                "
              />

              <input
                type="email"
                placeholder="Email Address"
                className="
                  w-full
                  p-4
                  rounded-xl
                  bg-slate-800
                  focus:outline-none
                  focus:ring-2
                  focus:ring-yellow-500
                "
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="
                  w-full
                  p-4
                  rounded-xl
                  bg-slate-800
                  focus:outline-none
                  focus:ring-2
                  focus:ring-yellow-500
                "
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="date"
                  className="
                    p-4
                    rounded-xl
                    bg-slate-800
                    focus:outline-none
                  "
                />

                <input
                  type="date"
                  className="
                    p-4
                    rounded-xl
                    bg-slate-800
                    focus:outline-none
                  "
                />
              </div>

              <select
                className="
                  w-full
                  p-4
                  rounded-xl
                  bg-slate-800
                "
              >
                <option>Select Room Type</option>
                <option>Deluxe Room</option>
                <option>Executive Suite</option>
                <option>Presidential Suite</option>
              </select>

              <input
                type="number"
                placeholder="Guests"
                className="
                  w-full
                  p-4
                  rounded-xl
                  bg-slate-800
                "
              />

              <textarea
                rows="4"
                placeholder="Special Requests"
                className="
                  w-full
                  p-4
                  rounded-xl
                  bg-slate-800
                "
              />

              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="
                  w-full
                  bg-yellow-500
                  hover:bg-yellow-400
                  text-black
                  font-bold
                  py-4
                  rounded-xl
                "
              >
                Book Now
              </motion.button>

            </form>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8 text-center">

              <div>
                <h4 className="text-yellow-400 text-2xl font-bold">
                  150+
                </h4>
                <p className="text-sm">Rooms</p>
              </div>

              <div>
                <h4 className="text-yellow-400 text-2xl font-bold">
                  5000+
                </h4>
                <p className="text-sm">Guests</p>
              </div>

              <div>
                <h4 className="text-yellow-400 text-2xl font-bold">
                  24/7
                </h4>
                <p className="text-sm">Support</p>
              </div>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}