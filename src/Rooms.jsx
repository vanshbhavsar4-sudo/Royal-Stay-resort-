const rooms = [
  {
    name: "Deluxe Room",
    price: "₹4,999",
    img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a"
  },
  {
    name: "Executive Suite",
    price: "₹7,999",
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
  },
  {
    name: "Presidential Suite",
    price: "₹12,999",
    img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461"
  }
];

export default function Rooms() {
  return (
    <section id="rooms" className="py-24 bg-slate-900">
      <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
        Luxury Rooms
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {rooms.map((room) => (
          <div className="bg-slate-800 rounded-xl overflow-hidden">
            <img
              src={room.img}
              alt={room.name}
              className="h-64 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-bold text-white">
                {room.name}
              </h3>

              <p className="text-yellow-400 mt-2">
                {room.price}/Night
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}