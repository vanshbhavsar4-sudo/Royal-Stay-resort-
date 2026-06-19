export default function Hero({ setActivePage }) {
  return (
    <section
      id="home"
      className="h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1564501049412-61c2a3083791')",
      }}
    >
      <div className="bg-black/60 p-10 rounded-xl text-center">
        <h1 className="text-6xl font-bold text-yellow-400">
          Luxury Hotel Experience
        </h1>

        <p className="mt-5 text-xl text-white">
          Comfort, Elegance & Hospitality
        </p>

        <button
          type="button"
          onClick={() => setActivePage("Booking")}
          className="mt-8 px-8 py-3 bg-yellow-500 text-black rounded-full"
        >
          Book Now
        </button>
      </div>
    </section>
  );
}