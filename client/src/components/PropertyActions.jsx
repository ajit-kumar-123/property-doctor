import { useState } from "react";
import {
  Heart,
  Share2,
  Printer,
  Download,
  Check,
} from "lucide-react";

function PropertyActions() {
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);

  // Save property
  const handleSave = () => {
    setSaved((prev) => !prev);
  };

  // Share property
  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Property Doctor",
          text: "Check out this property on Property Doctor",
          url: window.location.href,
        });

        setShared(true);

        setTimeout(() => {
          setShared(false);
        }, 2000);
      } else {
        await navigator.clipboard.writeText(
          window.location.href
        );

        setShared(true);

        setTimeout(() => {
          setShared(false);
        }, 2000);
      }
    } catch (error) {
      console.log("Share cancelled");
    }
  };

  // Print
  const handlePrint = () => {
    window.print();
  };

  // Brochure
  const handleBrochure = () => {
    alert(
      "Property brochure is coming soon. Our team will provide it shortly."
    );
  };

  return (
    <section className="bg-white rounded-2xl shadow-lg p-6 mb-10">

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        {/* SAVE */}

        <button
          onClick={handleSave}
          className={`flex items-center justify-center gap-2 py-4 rounded-xl border transition font-semibold ${
            saved
              ? "bg-red-600 text-white border-red-600"
              : "hover:bg-red-600 hover:text-white"
          }`}
        >
          <Heart
            size={20}
            fill={saved ? "currentColor" : "none"}
          />

          {saved ? "Saved" : "Save"}
        </button>

        {/* SHARE */}

        <button
          onClick={handleShare}
          className={`flex items-center justify-center gap-2 py-4 rounded-xl border transition font-semibold ${
            shared
              ? "bg-blue-600 text-white border-blue-600"
              : "hover:bg-blue-600 hover:text-white"
          }`}
        >
          {shared ? (
            <>
              <Check size={20} />
              Copied
            </>
          ) : (
            <>
              <Share2 size={20} />
              Share
            </>
          )}
        </button>

        {/* PRINT */}

        <button
          onClick={handlePrint}
          className="flex items-center justify-center gap-2 py-4 rounded-xl border hover:bg-green-600 hover:text-white transition font-semibold"
        >
          <Printer size={20} />
          Print
        </button>

        {/* BROCHURE */}

        <button
          onClick={handleBrochure}
          className="flex items-center justify-center gap-2 py-4 rounded-xl border hover:bg-gray-900 hover:text-white transition font-semibold"
        >
          <Download size={20} />
          Brochure
        </button>

      </div>

      {/* SAVE MESSAGE */}

      {saved && (
        <p className="text-center text-green-600 text-sm mt-4">
          ✓ Property saved successfully.
        </p>
      )}

    </section>
  );
}

export default PropertyActions;