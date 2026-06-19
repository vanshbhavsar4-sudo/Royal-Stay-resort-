import { motion } from "framer-motion";

const pricingPlans = [
  {
    title: "Deluxe Room",
    price: "₹4,999",
    image:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a",
    features: [
      "King Size Bed",
      "Free WiFi",
      "Air Conditioning",
      "Smart TV",
    ],
  },
  {
    title: "Executive Suite",
    price: "₹7,999",
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd",
    features: [
      "Luxury Interior",
      "Private Balcony",
      "Mini Bar",
      "24/7 Room Service",
    ],
    featured: true,
  },
  {
    title: "Presidential Suite",
    price: "₹12,999",
    image:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
    features: [
      "Ocean View",
      "Private Lounge",
      "Jacuzzi",
      "Premium Services",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-yellow-400">
            Room Pricing
          </h2>

          <p className="text-gray-300 mt-4">
            Choose the perfect room for your luxury stay.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8">

          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -12,
                scale: 1.03,
              }}
              className={`rounded-3xl overflow-hidden shadow-xl
                ${
                  plan.featured
                    ? "border-2 border-yellow-400"
                    : "border border-slate-700"
                }
                bg-slate-900`}
            >

              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={plan.image}
                  alt={plan.title}
                  className="
                    h-64
                    w-full
                    object-cover
                    hover:scale-110
                    transition
                    duration-700
                  "
                />
              </div>

              {/* Content */}
              <div className="p-8">

                {plan.featured && (
                  <span className="bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </span>
                )}

                <h3 className="text-3xl font-bold mt-4">
                  {plan.title}
                </h3>

                <p className="text-5xl text-yellow-400 font-bold mt-4">
                  {plan.price}
                </p>

                <p className="text-gray-400 mb-6">
                  Per Night
                </p>

                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      ✅ {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className="
                    w-full
                    mt-8
                    bg-yellow-500
                    hover:bg-yellow-400
                    text-black
                    py-3
                    rounded-xl
                    font-bold
                    transition
                  "
                >
                  Book Now
                </button>

              </div>
            </motion.div>
          ))}

        </div>

        {/* Bottom Statistics */}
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
            <p>Luxury Rooms</p>
          </div>

          <div className="bg-slate-900 p-8 rounded-2xl text-center">
            <h3 className="text-4xl font-bold text-yellow-400">
              5000+
            </h3>
            <p>Happy Guests</p>
          </div>

          <div className="bg-slate-900 p-8 rounded-2xl text-center">
            <h3 className="text-4xl font-bold text-yellow-400">
              25+
            </h3>
            <p>Years Experience</p>
          </div>

          <div className="bg-slate-900 p-8 rounded-2xl text-center">
            <h3 className="text-4xl font-bold text-yellow-400">
              24/7
            </h3>
            <p>Support</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}