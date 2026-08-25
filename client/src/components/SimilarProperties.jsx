import { Link, useParams } from "react-router-dom";
import properties from "../data/properties";

function SimilarProperties() {
  const { id } = useParams();

  const currentId = Number(id);

  const currentProperty = properties.find(
    (property) => property.id === currentId
  );

  let similarProperties = properties.filter(
    (property) => property.id !== currentId
  );

  // Same property type ko priority
  if (currentProperty) {
    const sameType = similarProperties.filter(
      (property) =>
        property.type === currentProperty.type
    );

    const otherProperties = similarProperties.filter(
      (property) =>
        property.type !== currentProperty.type
    );

    similarProperties = [
      ...sameType,
      ...otherProperties,
    ];
  }

  // Sirf 3 properties
  similarProperties = similarProperties.slice(0, 3);

  return (
    <section className="mb-10">

      {/* Heading */}

      <div className="mb-8">

        <p className="text-blue-600 font-semibold uppercase text-sm">
          You May Also Like
        </p>

        <h2 className="text-3xl font-bold text-gray-900 mt-1">
          Similar Properties
        </h2>

        <p className="text-gray-500 mt-2">
          Explore other properties that may match your requirements.
        </p>

      </div>

      {/* PROPERTY CARDS */}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {similarProperties.map((property) => (

          <div
            key={property.id}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
          >

            {/* IMAGE */}

            <div className="relative">

              <img
                src={property.images[0]}
                alt={property.title}
                className="w-full h-56 object-cover"
              />

              {/* VERIFIED */}

              {property.verified && (
                <span className="absolute top-3 left-3 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  ✓ Verified
                </span>
              )}

              {/* FEATURED */}

              {property.featured && (
                <span className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  ★ Featured
                </span>
              )}

            </div>

            {/* CONTENT */}

            <div className="p-5">

              <h3 className="text-xl font-bold text-gray-900">
                {property.title}
              </h3>

              <p className="text-gray-500 mt-2">
                📍 {property.location}
              </p>

              <p className="text-blue-700 font-bold text-2xl mt-4">
                {property.price}
              </p>

              {/* INFO */}

              <div className="flex justify-between mt-4 text-sm text-gray-600">

                <span>
                  🛏 {property.bedrooms} BHK
                </span>

                <span>
                  📐 {property.area}
                </span>

              </div>

              {/* BUTTON */}

              <Link
                to={`/property/${property.id}`}
                className="block mt-5 text-center bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition font-semibold"
              >
                View Details
              </Link>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default SimilarProperties;