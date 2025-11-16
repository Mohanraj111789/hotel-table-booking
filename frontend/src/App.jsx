import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import AdminDashboard from "./pages/AdminDashboard";
import HolidayOffers from "./components/HolidayOffers";

export default function App() {
  const testOffers = [
    { id: 1, title: "Christmas Special", description: "Flat 25% OFF", discount: 25 },
    { id: 2, title: "New Year Offer", description: "Free welcome drink", discount: 0 },
  ];
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/offers" element={<HolidayOffers offers={testOffers} />} />
      </Routes>
    </Router>
  );
}
