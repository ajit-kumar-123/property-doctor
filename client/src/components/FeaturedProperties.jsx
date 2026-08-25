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
    <section className="py-20 bg-gray-100">

      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION HEADER */}

        <div className="text-center max-w-2xl mx-auto mb-12">

          <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
            Handpicked For You
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
            Featured Properties
          </h2>

          <p className="text-gray-500 mt-4 leading-7">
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {featuredProperties.map((property) => (

              <div
                key={property.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >

                {/* IMAGE */}

                <div className="relative overflow-hidden">

                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                  />

                  {/* OVERLAY */}

                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />

                  {/* BADGES */}

                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">

                    {property.verified && (
                      <span className="flex items-center gap-1 bg-green-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow">
                        <ShieldCheck size={14} />
                        Verified
                      </span>
                    )}

                  </div>

                  {property.featured && (
                    <span className="absolute top-4 right-4 flex items-center gap-1 bg-yellow-400 text-black px-3 py-1.5 rounded-full text-xs font-bold shadow">
                      <Star
                        size={14}
                        fill="currentColor"
                      />
                      Featured
                    </span>
                  )}

                </div>

                {/* CONTENT */}

                <div className="p-6">

                  {/* TITLE */}

                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-700 transition">
                    {property.title}
                  </h3>

                  {/* LOCATION */}

                  <div className="flex items-center gap-2 text-gray-500 mt-2">

                    <MapPin
                      size={17}
                      className="text-blue-600"
                    />

                    <span>
                      {property.location}
                    </span>

                  </div>

                  {/* PRICE */}

                  <p className="text-blue-700 text-2xl font-bold mt-4">
                    {property.price}
                  </p>

                  {/* PROPERTY INFO */}

                  <div className="grid grid-cols-3 gap-2 mt-5">

                    <div className="bg-gray-50 rounded-lg p-3 text-center">

                      <BedDouble
                        size={20}
                        className="mx-auto text-blue-600 mb-1"
                      />

                      <p className="font-semibold text-sm">
                        {property.bedrooms}
                      </p>

                      <p className="text-gray-500 text-xs">
                        {property.type === "Plot"
                          ? "Plot"
                          : "Beds"}
                      </p>

                    </div>

                    <div className="bg-gray-50 rounded-lg p-3 text-center">

                      <Bath
                        size={20}
                        className="mx-auto text-blue-600 mb-1"
                      />

                      <p className="font-semibold text-sm">
                        {property.bathrooms}
                      </p>

                      <p className="text-gray-500 text-xs">
                        Bath
                      </p>

                    </div>

                    <div className="bg-gray-50 rounded-lg p-3 text-center">

                      <Ruler
                        size={20}
                        className="mx-auto text-blue-600 mb-1"
                      />

                      <p className="font-semibold text-xs">
                        {property.area}
                      </p>

                      <p className="text-gray-500 text-xs">
                        Area
                      </p>

                    </div>

                  </div>

                  {/* PROPERTY TYPE */}

                  <div className="mt-4">

                    <span className="inline-block bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {property.type}
                    </span>

                  </div>

                  {/* BUTTON */}

                  <Link
                    to={`/property/${property.id}`}
                    className="mt-6 flex items-center justify-center gap-2 bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition font-semibold"
                  >
                    View Details
                    <ArrowRight size={18} />
                  </Link>

                </div>

              </div>

            ))}

          </div>

        )}

        {/* VIEW ALL */}

        <div className="text-center mt-12">

          <Link
            to="/properties"
            className="inline-flex items-center gap-2 border-2 border-blue-700 text-blue-700 px-7 py-3 rounded-lg font-semibold hover:bg-blue-700 hover:text-white transition"
          >
            View All Properties
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>

    </section>
  );
}

export default FeaturedProperties;