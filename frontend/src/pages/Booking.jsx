import Navbar from "../components/Navbar";
import TableLayout from "../components/TableLayout";
import { useState } from "react";

export default function Booking() {
  const [tables] = useState([
    { id: 1, number: 1, capacity: 4, type: "Regular" },
    { id: 2, number: 2, capacity: 6, type: "Family" },
    { id: 3, number: 3, capacity: 2, type: "Couple" },
  ]);

  const handleBooking = (table) => {
    alert(`Table ${table.number} booked successfully!`);
  };

  return (
    <>
      <Navbar />
      <div className="p-4">
        <TableLayout tables={tables} onBook={handleBooking} />
      </div>
    </>
  );
}
