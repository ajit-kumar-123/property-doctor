import { useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";

function PropertyGallery({ property }) {
  const [selectedImage, setSelectedImage] = useState(
    property.images[0]
  );

  const [showViewer, setShowViewer] = useState(false);

  const currentIndex = property.images.indexOf(
    selectedImage
  );

  const nextImage = () => {
    const nextIndex =
      currentIndex === property.images.length - 1
        ? 0
        : currentIndex + 1;

    setSelectedImage(property.images[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex =
      currentIndex === 0
        ? property.images.length - 1
        : currentIndex - 1;

    setSelectedImage(property.images[prevIndex]);
  };

  return (
    <>
      <section className="mb-10">

        {/* MAIN IMAGE */}

        <div className="relative group">

          <img
            src={selectedImage}
            alt={property.title}
            onClick={() => setShowViewer(true)}
            className="w-full h-[350px] md:h-[550px] rounded-2xl object-cover cursor-pointer"
          />

          {/* TOP BADGES */}

          <div className="absolute top-4 left-4 flex flex-wrap gap-2">

            {property.verified && (
              <span className="bg-green-600 text-white px-3 py-2 rounded-full text-sm font-semibold shadow">
                ✓ Verified
              </span>
            )}

            {property.featured && (
              <span className="bg-red-600 text-white px-3 py-2 rounded-full text-sm font-semibold shadow">
                ★ Featured
              </span>
            )}

            <span className="bg-blue-600 text-white px-3 py-2 rounded-full text-sm font-semibold shadow">
              📸 {property.images.length} Photos
            </span>

          </div>

          {/* FULLSCREEN BUTTON */}

          <button
            onClick={() => setShowViewer(true)}
            className="absolute top-4 right-4 bg-black/60 text-white p-3 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition"
            title="View Fullscreen"
          >
            <Maximize2 size={22} />
          </button>

          {/* PREVIOUS */}

          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 text-white p-3 rounded-full hover:bg-black/80 transition"
          >
            <ChevronLeft size={28} />
          </button>

          {/* NEXT */}

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 text-white p-3 rounded-full hover:bg-black/80 transition"
          >
            <ChevronRight size={28} />
          </button>

          {/* IMAGE COUNTER */}

          <div className="absolute bottom-4 right-4 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
            {currentIndex + 1} / {property.images.length}
          </div>

        </div>

        {/* THUMBNAILS */}

        <div className="flex gap-3 mt-5 overflow-x-auto pb-2">

          {property.images.map((img, index) => (

            <button
              key={index}
              onClick={() => setSelectedImage(img)}
              className={`flex-shrink-0 rounded-xl overflow-hidden border-4 transition ${
                selectedImage === img
                  ? "border-blue-600"
                  : "border-transparent"
              }`}
            >

              <img
                src={img}
                alt={`${property.title} ${index + 1}`}
                className="w-24 h-20 md:w-32 md:h-24 object-cover"
              />

            </button>

          ))}

        </div>

      </section>

      {/* FULLSCREEN VIEWER */}

      {showViewer && (

        <div className="fixed inset-0 bg-black/95 z-[9999] flex items-center justify-center">

          {/* CLOSE */}

          <button
            onClick={() => setShowViewer(false)}
            className="absolute top-5 right-5 md:top-8 md:right-8 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full"
          >
            <X size={30} />
          </button>

          {/* PREVIOUS */}

          <button
            onClick={prevImage}
            className="absolute left-3 md:left-8 text-white bg-white/10 hover:bg-white/20 p-2 md:p-3 rounded-full"
          >
            <ChevronLeft size={35} />
          </button>

          {/* IMAGE */}

          <img
            src={selectedImage}
            alt={property.title}
            className="max-h-[80vh] max-w-[85vw] object-contain rounded-xl"
          />

          {/* NEXT */}

          <button
            onClick={nextImage}
            className="absolute right-3 md:right-8 text-white bg-white/10 hover:bg-white/20 p-2 md:p-3 rounded-full"
          >
            <ChevronRight size={35} />
          </button>

          {/* COUNTER */}

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/10 text-white px-5 py-2 rounded-full">
            {currentIndex + 1} / {property.images.length}
          </div>

        </div>

      )}
    </>
  );
}

export default PropertyGallery;