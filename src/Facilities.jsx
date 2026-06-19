export default function Facilities() {
  const facilities = [
    {
      title: "Infinity Pool",
      image:
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d",
      description: "Relax in our luxury infinity pool with stunning views.",
      icon: "🏊",
    },
    {
      title: "Fine Dining",
      image:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9",
      description: "Enjoy delicious meals prepared by expert chefs.",
      icon: "🍽️",
    },
    
    {
      title: "Fitness Center",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
      description: "Stay active with modern gym equipment.",
      icon: "🏋️",
    },
    {
      title: "Luxury Rooms",
      image:
        "https://images.unsplash.com/photo-1566665797739-1674de7a421a",
      description: "Elegant rooms designed for comfort and style.",
      icon: "🛏️",
    },
    {
      title: "Free WiFi",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a",
      description: "High-speed internet access throughout the resort.",
      icon: "📶",
    },
  ];

  return (
    <section
      id="facilities"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center text-yellow-400 mb-4">
          Our Facilities
        </h2>

        <p className="text-center text-gray-300 mb-14">
          Experience luxury and comfort with world-class amenities.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className="
                bg-slate-900
                rounded-2xl
                overflow-hidden
                shadow-lg
                hover:shadow-yellow-500/30
                hover:-translate-y-3
                transition-all
                duration-500
                group
              "
            >
              <div className="overflow-hidden">
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="
                    h-64
                    w-full
                    object-cover
                    group-hover:scale-110
                    transition-transform
                    duration-700
                  "
                />
              </div>

              <div className="p-6">
                <div className="text-4xl mb-3">
                  {facility.icon}
                </div>

                <h3 className="text-2xl font-bold text-yellow-400">
                  {facility.title}
                </h3>

                <p className="mt-3 text-gray-300">
                  {facility.description}
                </p>

                <button
                  className="
                    mt-5
                    px-5
                    py-2
                    bg-yellow-500
                    text-black
                    rounded-lg
                    hover:bg-yellow-400
                    transition
                  "
                >
                  Explore
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}