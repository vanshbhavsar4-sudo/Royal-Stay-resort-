import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white overflow-hidden">

      {/* Top Footer */}
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-4 gap-10">

          {/* Hotel Info */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-yellow-400 mb-4">
              ♛ Royal Stay
            </h2>

            <p className="text-gray-400 leading-7">
              Experience luxury, comfort, and world-class hospitality
              at Royal Stay Resort. Your perfect destination for
              relaxation and unforgettable memories.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-yellow-400 mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#home" className="hover:text-yellow-400 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-yellow-400 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#rooms" className="hover:text-yellow-400 transition">
                  Rooms
                </a>
              </li>

              <li>
                <a href="#pricing" className="hover:text-yellow-400 transition">
                  Pricing
                </a>
              </li>

              <li>
                <a href="#booking" className="hover:text-yellow-400 transition">
                  Booking
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-yellow-400 mb-5">
              Contact Info
            </h3>

            <div className="space-y-4 text-gray-400">

              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-yellow-400" />
                <span>Ahmedabad, Gujarat, India</span>
              </div>

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-yellow-400" />
                <span>+91 9876543210</span>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-yellow-400" />
                <span>info@royalstay.com</span>
              </div>

            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-yellow-400 mb-5">
              Newsletter
            </h3>

            <p className="text-gray-400 mb-4">
              Subscribe for special offers and updates.
            </p>

            <input
              type="email"
              placeholder="Your Email"
              className="
                w-full
                p-3
                rounded-lg
                bg-slate-900
                border
                border-slate-700
                outline-none
                focus:border-yellow-400
              "
            />

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="
                mt-4
                w-full
                bg-yellow-500
                hover:bg-yellow-400
                text-black
                font-bold
                py-3
                rounded-lg
              "
            >
              Subscribe
            </motion.button>
          </motion.div>

        </div>
      </div>

      {/* Social Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="
          border-t
          border-slate-800
          py-8
        "
      >
        <div className="flex justify-center gap-6">

          <motion.a
            whileHover={{ y: -6 }}
            href="#"
            className="
              bg-slate-900
              p-4
              rounded-full
              hover:text-yellow-400
              transition
            "
          >
            <FaFacebookF />
          </motion.a>

          <motion.a
            whileHover={{ y: -6 }}
            href="#"
            className="
              bg-slate-900
              p-4
              rounded-full
              hover:text-yellow-400
              transition
            "
          >
            <FaInstagram />
          </motion.a>

          <motion.a
            whileHover={{ y: -6 }}
            href="#"
            className="
              bg-slate-900
              p-4
              rounded-full
              hover:text-yellow-400
              transition
            "
          >
            <FaTwitter />
          </motion.a>

          <motion.a
            whileHover={{ y: -6 }}
            href="#"
            className="
              bg-slate-900
              p-4
              rounded-full
              hover:text-yellow-400
              transition
            "
          >
            <FaLinkedinIn />
          </motion.a>

        </div>
      </motion.div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800 py-6">
        <p className="text-center text-gray-500">
          © 2026 Royal Stay Resort. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}