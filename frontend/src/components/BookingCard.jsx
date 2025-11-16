export default function BookingCard({ table, onBook }) {
  return (
    <div className="border rounded-xl p-4 shadow-md bg-white hover:shadow-lg transition">
      <h2 className="text-xl font-bold mb-2">Table {table.number}</h2>

      <p className="text-gray-600 mb-1">Capacity: {table.capacity} people</p>
      <p className="text-gray-600 mb-3">Type: {table.type}</p>

      <button
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        onClick={() => onBook(table)}
      >
        Book Now
      </button>
    </div>
  );
}
