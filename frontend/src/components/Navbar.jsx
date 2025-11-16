import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md px-6 py-3 flex items-center justify-between">
      <h1 className="text-2xl font-bold text-blue-600">HotelBook</h1>

      <div className="flex gap-6 text-lg">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <Link to="/booking" className="hover:text-blue-600">Booking</Link>
        <Link to="/offers" className="hover:text-blue-600">Holiday Offers</Link>
        <Link to="/admin" className="hover:text-blue-600">Admin</Link>
      </div>
    </nav>
  );
}
