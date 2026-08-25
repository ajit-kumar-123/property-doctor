import { Phone, MessageCircle } from "lucide-react";

function PropertyInfo({ property }) {
  return (
    <section className="bg-white rounded-2xl shadow-lg p-8 mb-10">
      <div className="flex flex-col lg:flex-row justify-between">
        <div>
          <h1 className="text-4xl font-bold">
            {property.title}
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            📍 {property.location}
          </p>

          <h2 className="text-4xl text-blue-700 font-bold mt-5">
            {property.price}
          </h2>
        </div>

        <div className="flex gap-4 mt-8 lg:mt-0">
          <a
            href="tel:+917800340223"
            className="bg-blue-700 text-white px-8 py-4 rounded-xl flex items-center gap-2"
          >
            <Phone size={22} />
            Call Now
          </a>

          <a
            href="https://wa.me/917800340223"
            className="bg-green-600 text-white px-8 py-4 rounded-xl flex items-center gap-2"
          >
            <MessageCircle size={22} />
            WhatsApp
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
        <div className="bg-gray-100 rounded-xl p-5 text-center">
          <h3 className="font-bold text-xl">{property.bedrooms} BHK</h3>
          <p>Bedrooms</p>
        </div>

        <div className="bg-gray-100 rounded-xl p-5 text-center">
          <h3 className="font-bold text-xl">{property.bathrooms}</h3>
          <p>Bathrooms</p>
        </div>

        <div className="bg-gray-100 rounded-xl p-5 text-center">
          <h3 className="font-bold text-xl">{property.area}</h3>
          <p>Area</p>
        </div>

        <div className="bg-gray-100 rounded-xl p-5 text-center">
          <h3 className="font-bold text-xl">{property.parking}</h3>
          <p>Parking</p>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          Description
        </h2>

        <p className="text-gray-600 leading-8">
          {property.description}
        </p>
      </div>
    </section>
  );
}

export default PropertyInfo;