import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-3xl font-bold">Welcome to Hotel Table Booking</h1>
        <p className="mt-2 text-gray-600">Book your table easily — even during holidays!</p>
      </div>
    </>
  );
}
