import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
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
            Contact Us
          </h2>

          <p className="text-gray-300 mt-4">
            We're here to help you plan your perfect luxury stay.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200"
              alt="Hotel Lobby"
              className="
                rounded-3xl
                h-[550px]
                w-full
                object-cover
                hover:scale-105
                transition
                duration-700
                shadow-2xl
              "
            />
          </motion.div>

          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: 120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >

            {/* Address */}
            <div className="bg-slate-900 p-6 rounded-2xl mb-5 hover:border hover:border-yellow-400 transition">
              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-yellow-400 text-3xl" />
                <div>
                  <h3 className="text-xl font-bold">Address</h3>
                  <p className="text-gray-300">
                    SG Highway, Ahmedabad, Gujarat
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-slate-900 p-6 rounded-2xl mb-5 hover:border hover:border-yellow-400 transition">
              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-yellow-400 text-3xl" />
                <div>
                  <h3 className="text-xl font-bold">Phone</h3>
                  <p className="text-gray-300">
                    +91 9876543210
                  </p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-slate-900 p-6 rounded-2xl mb-5 hover:border hover:border-yellow-400 transition">
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-yellow-400 text-3xl" />
                <div>
                  <h3 className="text-xl font-bold">Email</h3>
                  <p className="text-gray-300">
                    info@royalstay.com
                  </p>
                </div>
              </div>
            </div>

            {/* Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="
                bg-yellow-500
                hover:bg-yellow-400
                text-black
                px-8
                py-4
                rounded-xl
                font-bold
                mt-4
              "
            >
              View Location
            </motion.button>

            {/* Social Icons */}
            <div className="flex gap-4 mt-8">
              <motion.a
                whileHover={{ y: -5 }}
                href="#"
                className="bg-slate-900 p-4 rounded-full"
              >
                <FaFacebookF />
              </motion.a>

              <motion.a
                whileHover={{ y: -5 }}
                href="#"
                className="bg-slate-900 p-4 rounded-full"
              >
                <FaInstagram />
              </motion.a>

              <motion.a
                whileHover={{ y: -5 }}
                href="#"
                className="bg-slate-900 p-4 rounded-full"
              >
                <FaTwitter />
              </motion.a>
            </div>

          </motion.div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-6 mt-20"
        >
          <div className="bg-slate-900 p-6 rounded-2xl text-center">
            <h3 className="text-4xl text-yellow-400 font-bold">
              150+
            </h3>
            <p>Luxury Rooms</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-center">
            <h3 className="text-4xl text-yellow-400 font-bold">
              5000+
            </h3>
            <p>Guests</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-center">
            <h3 className="text-4xl text-yellow-400 font-bold">
              25+
            </h3>
            <p>Years Experience</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl text-center">
            <h3 className="text-4xl text-yellow-400 font-bold">
              24/7
            </h3>
            <p>Support</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}