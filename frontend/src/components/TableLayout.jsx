import BookingCard from "./BookingCard";

export default function TableLayout({ tables, onBook }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
      {tables.map((table) => (
        <BookingCard key={table.id} table={table} onBook={onBook} />
      ))}
    </div>
  );
}
