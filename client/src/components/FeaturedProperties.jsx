
import { Link } from "react-router-dom";
import {
  MapPin,
  BedDouble,
  Bath,
  Ruler,
  ArrowRight,
  ShieldCheck,
  Star,
} from "lucide-react";

import properties from "../data/properties";

function FeaturedProperties() {
  const featuredProperties = properties.filter(
    (property) => property.featured
  );

  return (
    <section className="py-14 bg-gray-100">
      <div className="max-w-6xl mx-auto px-5">

        {/* SECTION HEADER */}
        <div className="text-center max-w-xl mx-auto mb-9">
          <p className="text-blue-600 font-semibold uppercase tracking-wider text-xs">
            Handpicked For You
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Featured Properties
          </h2>

          <p className="text-gray-500 text-sm mt-3 leading-6">
            Explore some of our most trusted and premium
            properties available for sale in Lucknow.
          </p>
        </div>

        {/* PROPERTY GRID */}
        {featuredProperties.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-500">
              No featured properties available.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {featuredProperties.map((property) => (
              <div
                key={property.id}
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >

                {/* IMAGE */}
                <div className="relative overflow-hidden">
                  <img
                    src={property.images?.[0]}
                    alt={property.title}
                    className="w-full h-44 sm:h-48 object-cover group-hover:scale-105 transition duration-500"
                  />

                  {property.verified && (
                    <span className="absolute top-3 left-3 flex items-center gap-1 bg-green-600 text-white px-2.5 py-1 rounded-full text-xs font-semibold">
                      <ShieldCheck size={13} />
                      Verified
                    </span>
                  )}

                  {property.featured && (
                    <span className="absolute top-3 right-3 flex items-center gap-1 bg-yellow-400 text-black px-2.5 py-1 rounded-full text-xs font-bold">
                      <Star size={12} fill="currentColor" />
                      Featured
                    </span>
                  )}
                </div>

                {/* CONTENT */}
                <div className="p-4">

                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-700 transition line-clamp-2 min-h-12">
                    {property.title}
                  </h3>

                  {/* LOCATION */}
                  <div className="flex items-start gap-1.5 text-gray-500 mt-2">
                    <MapPin
                      size={15}
                      className="text-blue-600 shrink-0 mt-0.5"
                    />
                    <span className="text-xs line-clamp-2">
                      {property.location}
                    </span>
                  </div>

                  {/* PRICE */}
                  <p className="text-blue-700 text-xl font-bold mt-3">
                    {property.price}
                  </p>

                  {/* PROPERTY INFO */}
                  <div className="grid grid-cols-3 gap-2 mt-4">

                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <BedDouble
                        size={17}
                        className="mx-auto text-blue-600 mb-1"
                      />
                      <p className="font-semibold text-xs">
                        {property.bedrooms}
                      </p>
                      <p className="text-gray-500 text-xs">
                        {property.type === "Plot" ? "Plot" : "Beds"}
                      </p>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <Bath
                        size={17}
                        className="mx-auto text-blue-600 mb-1"
                      />
                      <p className="font-semibold text-xs">
                        {property.bathrooms}
                      </p>
                      <p className="text-gray-500 text-xs">Bath</p>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <Ruler
                        size={17}
                        className="mx-auto text-blue-600 mb-1"
                      />
                      <p className="font-semibold text-xs line-clamp-1">
                        {property.area}
                      </p>
                      <p className="text-gray-500 text-xs">Area</p>
                    </div>

                  </div>

                  {/* PROPERTY TYPE */}
                  <div className="mt-3">
                    <span className="inline-block bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full text-xs font-medium">
                      {property.type}
                    </span>
                  </div>

                  {/* BUTTON */}
                  <Link
                    to={`/property/${property.id}`}
                    className="mt-4 flex items-center justify-center gap-2 bg-blue-700 text-white py-2.5 rounded-lg hover:bg-blue-800 transition text-sm font-semibold"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>

                </div>
              </div>
            ))}
          </div>
        )}

        {/* VIEW ALL */}
        <div className="text-center mt-9">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 border-2 border-blue-700 text-blue-700 px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 hover:text-white transition"
          >
            View All Properties
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default FeaturedProperties;
