import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./Navbar";
import AdminPanel from "./AdminPanel";
import Hero from "./Hero";
import About from "./About";
import Rooms from "./Rooms";
import Facilities from "./Facilities";
import Pricing from "./Pricing";
import Gallery from "./Gallery";
import Testimonials from "./Testimonials";
import Booking from "./Booking";
import Contact from "./Contact";
import Footer from "./Footer";

const pageComponents = {
  Home: 
  Hero,
  About,
  Rooms,
  Facilities,
  Pricing,
  Gallery,
  Testimonials,
  Booking,
  Contact,
  Admin: AdminPanel,
};

function App() {
  const [activePage, setActivePage] = useState("Home");
  const [hotelData, setHotelData] = useState(
    JSON.parse(localStorage.getItem("hotelData")) || {
      hotelName: "Royal Stay Resort",
      heroTitle: "Luxury Hotel Experience",
      description: "Experience comfort, elegance and premium hospitality.",
      roomType: "Deluxe Room",
      roomPrice: "₹4,999",
      address: "Ahmedabad, Gujarat",
      contact: "+91 9876543210",
    }
  );

  const PageComponent = pageComponents[activePage] || Hero;
  const pageProps =
    activePage === "Admin"
      ? { hotelData, setHotelData }
      : activePage === "Home"
      ? { setActivePage }
      : {};

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <AnimatePresence mode="wait">
        <motion.main
          key={activePage}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="pt-24"
        >
          <PageComponent {...pageProps} />
        </motion.main>
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default App;