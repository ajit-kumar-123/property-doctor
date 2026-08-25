import { PlayCircle } from "lucide-react";

function PropertyVideo({ property }) {
  // Agar video available nahi hai
  if (!property.video) {
    return null;
  }

  return (
    <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-10">

      {/* Heading */}

      <div className="flex items-center gap-3 mb-6">

        <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
          <PlayCircle size={28} />
        </div>

        <div>
          <p className="text-blue-600 text-sm font-semibold uppercase">
            Explore Property
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Property Video Tour
          </h2>
        </div>

      </div>

      {/* Video */}

      <div className="relative aspect-video rounded-2xl overflow-hidden bg-black shadow-md">

        <iframe
          className="absolute inset-0 w-full h-full"
          src={property.video}
          title={`${property.title} Video Tour`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>

      </div>

      {/* Description */}

      <p className="text-gray-500 text-sm mt-4">
        Take a virtual tour of this property and explore its
        features, interiors and surroundings.
      </p>

    </section>
  );
}

export default PropertyVideo;