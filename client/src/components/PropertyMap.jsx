import { MapPin, ExternalLink } from "lucide-react";

function PropertyMap({ property }) {
  if (!property.map) {
    return null;
  }

  const googleMapsLink = property.map
    .replace("&output=embed", "")
    .replace("?output=embed", "");

  return (
    <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-10">

      {/* Heading */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

        <div className="flex items-center gap-3">

          <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
            <MapPin size={28} />
          </div>

          <div>
            <p className="text-blue-600 text-sm font-semibold uppercase">
              Location
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Property Location
            </h2>
          </div>

        </div>

        {/* Google Maps Button */}

        <a
          href={googleMapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-blue-700 text-white px-5 py-3 rounded-lg hover:bg-blue-800 transition font-semibold"
        >
          Open in Google Maps
          <ExternalLink size={18} />
        </a>

      </div>

      {/* Map */}

      <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

        <iframe
          title={`${property.title} Location`}
          className="w-full h-[350px] md:h-[450px]"
          src={property.map}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />

      </div>

      {/* Location Text */}

      <div className="flex items-center gap-2 mt-4 text-gray-600">

        <MapPin
          size={18}
          className="text-blue-600"
        />

        <span>
          {property.location}
        </span>

      </div>

    </section>
  );
}

export default PropertyMap;