import { motion } from "framer-motion";

const reviews = [
  {
    name: "John Smith",
    review: "Amazing service and beautiful luxury rooms.",
  },
  {
    name: "Sarah Wilson",
    review: "Best hotel experience I've ever had.",
  },
  {
    name: "Michael Brown",
    review: "Excellent hospitality and premium facilities.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-900 py-24 px-6 text-white">
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl text-center font-bold text-yellow-400 mb-16"
        >
          Guest Reviews
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-slate-800 p-8 rounded-2xl"
            >
              <div className="text-yellow-400 text-2xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-300">
                "{item.review}"
              </p>

              <h3 className="mt-5 font-bold text-yellow-400">
                {item.name}
              </h3>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}