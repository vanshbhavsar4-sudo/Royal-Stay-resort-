import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="bg-slate-950 text-white py-24 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-yellow-400">
            About Our Hotel
          </h2>

          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Experience luxury, elegance, and unforgettable hospitality
            at Royal Stay Resort.
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-3xl"
          >
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
              alt="Luxury Hotel"
              className="w-full h-[500px] object-cover hover:scale-110 transition duration-700"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-bold text-yellow-400 mb-6">
              Welcome To Royal Stay Resort
            </h3>

            <p className="text-gray-300 leading-8 mb-6">
              Royal Stay Resort offers world-class accommodation,
              luxury suites, premium dining experiences, wellness
              spa facilities, and breathtaking surroundings.
            </p>

            <p className="text-gray-300 leading-8">
              Whether you're traveling for business or leisure,
              our dedicated hospitality team ensures a memorable
              stay filled with comfort, relaxation, and elegance.
            </p>

            <button className="mt-8 bg-yellow-500 text-black px-8 py-3 rounded-lg font-bold hover:bg-yellow-400 transition">
              Explore More
            </button>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24"
        >
          <div className="bg-slate-900 p-8 rounded-2xl text-center">
            <h3 className="text-4xl font-bold text-yellow-400">
              150+
            </h3>
            <p className="mt-2 text-gray-300">
              Luxury Rooms
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-2xl text-center">
            <h3 className="text-4xl font-bold text-yellow-400">
              5000+
            </h3>
            <p className="mt-2 text-gray-300">
              Happy Guests
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-2xl text-center">
            <h3 className="text-4xl font-bold text-yellow-400">
              25+
            </h3>
            <p className="mt-2 text-gray-300">
              Years Experience
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-2xl text-center">
            <h3 className="text-4xl font-bold text-yellow-400">
              24/7
            </h3>
            <p className="mt-2 text-gray-300">
              Guest Support
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}