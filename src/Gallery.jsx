import { motion } from "framer-motion";

const galleryImages = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945",
  "https://images.unsplash.com/photo-1582719508461-905c673771fd",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-yellow-400">
            Hotel Gallery
          </h2>

          <p className="text-gray-300 mt-4">
            Explore our luxury rooms, pool, restaurant and resort views.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-2xl"
            >
              <img
                src={image}
                alt="Hotel Gallery"
                className="
                  w-full
                  h-72
                  object-cover
                  hover:scale-110
                  transition
                  duration-700
                  cursor-pointer
                "
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}