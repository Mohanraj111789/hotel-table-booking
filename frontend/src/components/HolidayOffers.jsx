export default function HolidayOffers({ offers }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Holiday Offers</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="bg-yellow-100 p-4 rounded-xl shadow-md border"
          >
            <h2 className="text-xl font-bold">{offer.title}</h2>
            <p className="text-gray-700">{offer.description}</p>
            <p className="text-green-700 font-bold mt-2">
              {offer.discount}% OFF
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
