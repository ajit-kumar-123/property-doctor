import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Home,
  IndianRupee,
  BedDouble,
  Search,
  RotateCcw,
} from "lucide-react";

function SearchBox() {
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");
  const [bhk, setBhk] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (location.trim()) {
      params.set("location", location.trim());
    }

    if (type) {
      params.set("type", type);
    }

    if (budget) {
      params.set("budget", budget);
    }

    if (bhk) {
      params.set("bhk", bhk);
    }

    navigate(`/properties?${params.toString()}`);
  };

  const handleReset = () => {
    setLocation("");
    setType("");
    setBudget("");
    setBhk("");
  };

  return (
    <div className="max-w-6xl mx-auto -mt-16 px-5 relative z-20">

      <div className="bg-white rounded-2xl shadow-2xl p-5 md:p-6">

        {/* Heading */}

        <div className="mb-5">

          <h2 className="text-xl md:text-2xl font-bold text-gray-900">
            Find Your Perfect Property
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Search properties according to your requirements.
          </p>

        </div>

        {/* SEARCH FIELDS */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">

          {/* LOCATION */}

          <div className="relative">

            <MapPin
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600"
            />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              className="w-full border border-gray-200 p-3 pl-10 rounded-lg outline-none focus:ring-2 focus:ring-blue-600"
            />

          </div>

          {/* PROPERTY TYPE */}

          <div className="relative">

            <Home
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600 pointer-events-none"
            />

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full border border-gray-200 p-3 pl-10 rounded-lg outline-none focus:ring-2 focus:ring-blue-600 bg-white"
            >
              <option value="">Property Type</option>
              <option value="Apartment">Apartment</option>
              <option value="Villa">Villa</option>
              <option value="Independent House">
                Independent House
              </option>
              <option value="Penthouse">Penthouse</option>
              <option value="Plot">Plot</option>
              <option value="Commercial">Commercial</option>
            </select>

          </div>

          {/* BUDGET */}

          <div className="relative">

            <IndianRupee
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600 pointer-events-none"
            />

            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full border border-gray-200 p-3 pl-10 rounded-lg outline-none focus:ring-2 focus:ring-blue-600 bg-white"
            >
              <option value="">Budget</option>
              <option value="25">10 - 25 Lakh</option>
              <option value="50">25 - 50 Lakh</option>
              <option value="100">50 Lakh - 1 Cr</option>
              <option value="101">1 Cr+</option>
            </select>

          </div>

          {/* BHK */}

          <div className="relative">

            <BedDouble
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600 pointer-events-none"
            />

            <select
              value={bhk}
              onChange={(e) => setBhk(e.target.value)}
              className="w-full border border-gray-200 p-3 pl-10 rounded-lg outline-none focus:ring-2 focus:ring-blue-600 bg-white"
            >
              <option value="">BHK</option>
              <option value="1">1 BHK</option>
              <option value="2">2 BHK</option>
              <option value="3">3 BHK</option>
              <option value="4">4+ BHK</option>
            </select>

          </div>

          {/* SEARCH BUTTON */}

          <button
            onClick={handleSearch}
            className="flex items-center justify-center gap-2 bg-blue-700 text-white rounded-lg py-3 font-semibold hover:bg-blue-800 transition"
          >
            <Search size={20} />
            Search Properties
          </button>

        </div>

        {/* RESET */}

        {(location || type || budget || bhk) && (
          <div className="flex justify-end mt-4">

            <button
              onClick={handleReset}
              className="flex items-center gap-2 text-gray-500 hover:text-blue-700 text-sm font-medium"
            >
              <RotateCcw size={16} />
              Clear Filters
            </button>

          </div>
        )}

      </div>

    </div>
  );
}

export default SearchBox;