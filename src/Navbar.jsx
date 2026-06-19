const navItems = [
  "Home",
  "About",
  "Rooms",
  "Facilities",
  "Pricing",
  "Gallery",
  "Testimonials",
  "Booking",
  "Contact",
  "Admin",
];

export default function Navbar({ activePage, setActivePage }) {
  return (
    <nav className="fixed top-0 w-full bg-black/70 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-3xl font-bold text-yellow-400">
          Royal Stay
        </h1>

        <ul className="hidden md:flex flex-wrap gap-3 text-white">
          {navItems.map((item) => (
            <li key={item}>
              <button
                type="button"
                onClick={() => setActivePage(item)}
                className={`rounded-full px-4 py-2 transition ${
                  activePage === item
                    ? "bg-yellow-400 text-black"
                    : "hover:bg-yellow-500/80"
                }`}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}