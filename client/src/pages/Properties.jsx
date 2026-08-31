import { Link, useSearchParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import {
  MapPin,
  BedDouble,
  Bath,
  Ruler,
  SlidersHorizontal,
  X,
  ArrowRight,
  LoaderCircle,
} from "lucide-react";

import Navbar from "../components/Navbar";
import staticProperties from "../data/properties";

function Properties() {
  const [searchParams] = useSearchParams();

  const [location, setLocation] = useState(
    searchParams.get("location") || ""
  );

  const [type, setType] = useState(
    searchParams.get("type") || ""
  );

  const [bhk, setBhk] = useState(
    searchParams.get("bhk") || ""
  );

  const [budget, setBudget] = useState(
    searchParams.get("budget") || ""
  );

  const [sort, setSort] = useState("");

  const [databaseProperties, setDatabaseProperties] = useState([]);

  const [loading, setLoading] = useState(true);

  const [apiError, setApiError] = useState("");

  // ==============================
  // LOAD MONGODB PROPERTIES
  // ==============================

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        setApiError("");

        const response = await fetch(
          "https://property-doctor.onrender.com/api/properties"
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load properties"
          );
        }

        setDatabaseProperties(
          Array.isArray(data.properties)
            ? data.properties
            : []
        );
      } catch (error) {
        console.error("Property fetch error:", error);

        setApiError(
          "Database properties could not be loaded."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  // ==============================
  // NORMALIZE STATIC + DATABASE DATA
  // ==============================

  const allProperties = useMemo(() => {
    const staticData = staticProperties.map(
      (property) => ({
        ...property,
        source: "static",
      })
    );

    const dbData = databaseProperties.map(
      (property) => ({
        ...property,

        // MongoDB _id ko string/id me convert
        id: property._id,

        // propertyType -> type
        type:
          property.propertyType ||
          property.type ||
          "",

        // MongoDB price Number hai
        // Existing static price String hai
        displayPrice:
          typeof property.price === "number"
            ? `₹${property.price.toLocaleString("en-IN")}`
            : property.price,

        // Public listing ko verified tab maana jayega
        // jab database property approved/verified ho
        verified:
          property.verified === true,

        source: "database",
      })
    );

    return [...dbData, ...staticData];
  }, [databaseProperties]);

  // ==============================
  // PRICE CONVERTER
  // ==============================

  const getPriceInLakh = (property) => {
    // MongoDB property
    if (typeof property.price === "number") {
      return property.price / 100000;
    }

    // Static property
    const priceText =
      property.displayPrice ||
      property.price ||
      "";

    const number = parseFloat(
      String(priceText).replace(/[^0-9.]/g, "")
    );

    if (String(priceText).includes("Cr")) {
      return number * 100;
    }

    return number;
  };

  // ==============================
  // FILTER
  // ==============================

  const filteredProperties = allProperties.filter(
    (property) => {

      const propertyType =
        property.type ||
        property.propertyType ||
        "";

      const propertyLocation =
        property.location || "";

      const bedrooms =
        Number(property.bedrooms) || 0;

      // Location
      const matchLocation =
        propertyLocation
          .toLowerCase()
          .includes(location.toLowerCase());

      // Type
      const matchType = type
        ? propertyType === type
        : true;

      // BHK
      const matchBhk = bhk
        ? bedrooms >= Number(bhk)
        : true;

      // Budget
      const price = getPriceInLakh(property);

      let matchBudget = true;

      if (budget === "25") {
        matchBudget = price <= 25;
      }

      if (budget === "50") {
        matchBudget =
          price > 25 && price <= 50;
      }

      if (budget === "100") {
        matchBudget =
          price > 50 && price <= 100;
      }

      if (budget === "101") {
        matchBudget = price > 100;
      }

      return (
        matchLocation &&
        matchType &&
        matchBhk &&
        matchBudget
      );
    }
  );

  // ==============================
  // SORT
  // ==============================

  const sortedProperties = [
    ...filteredProperties,
  ].sort((a, b) => {

    if (sort === "low") {
      return (
        getPriceInLakh(a) -
        getPriceInLakh(b)
      );
    }

    if (sort === "high") {
      return (
        getPriceInLakh(b) -
        getPriceInLakh(a)
      );
    }

    if (sort === "featured") {
      return (
        Number(b.featured) -
        Number(a.featured)
      );
    }

    return 0;
  });

  // ==============================
  // CLEAR FILTERS
  // ==============================

  const clearFilters = () => {
    setLocation("");
    setType("");
    setBhk("");
    setBudget("");
    setSort("");
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gray-100 py-10">

        <div className="max-w-7xl mx-auto px-5 md:px-6">

          {/* HEADER */}

          <div className="text-center mb-10">

            <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
              Find Your Dream Property
            </p>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
              Our Properties
            </h1>

            <p className="text-gray-500 mt-3">
              Explore residential and commercial properties.
            </p>

          </div>

          {/* FILTER BOX */}

          <div className="bg-white rounded-2xl shadow-lg p-5 md:p-6 mb-10">

            <div className="flex items-center gap-2 mb-5">

              <SlidersHorizontal
                size={22}
                className="text-blue-700"
              />

              <h2 className="text-xl font-bold">
                Search & Filter
              </h2>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">

              {/* LOCATION */}

              <div className="relative">

                <MapPin
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600"
                />

                <input
                  type="text"
                  placeholder="Search Location"
                  value={location}
                  onChange={(e) =>
                    setLocation(e.target.value)
                  }
                  className="w-full border rounded-lg p-3 pl-10 outline-none focus:ring-2 focus:ring-blue-600"
                />

              </div>

              {/* TYPE */}

              <select
                value={type}
                onChange={(e) =>
                  setType(e.target.value)
                }
                className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-600 bg-white"
              >

                <option value="">
                  All Property Types
                </option>

                <option value="Villa">
                  Villa
                </option>

                <option value="Apartment">
                  Apartment
                </option>

                <option value="Independent House">
                  Independent House
                </option>

                <option value="Penthouse">
                  Penthouse
                </option>

                <option value="Plot">
                  Plot
                </option>

                <option value="Commercial">
                  Commercial
                </option>

              </select>

              {/* BUDGET */}

              <select
                value={budget}
                onChange={(e) =>
                  setBudget(e.target.value)
                }
                className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-600 bg-white"
              >

                <option value="">
                  All Budgets
                </option>

                <option value="25">
                  Under ₹25 Lakh
                </option>

                <option value="50">
                  ₹25 - ₹50 Lakh
                </option>

                <option value="100">
                  ₹50 Lakh - ₹1 Cr
                </option>

                <option value="101">
                  Above ₹1 Cr
                </option>

              </select>

              {/* BHK */}

              <select
                value={bhk}
                onChange={(e) =>
                  setBhk(e.target.value)
                }
                className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-600 bg-white"
              >

                <option value="">
                  All BHK
                </option>

                <option value="1">
                  1 BHK+
                </option>

                <option value="2">
                  2 BHK+
                </option>

                <option value="3">
                  3 BHK+
                </option>

                <option value="4">
                  4 BHK+
                </option>

              </select>

              {/* SORT */}

              <select
                value={sort}
                onChange={(e) =>
                  setSort(e.target.value)
                }
                className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-600 bg-white"
              >

                <option value="">
                  Sort By
                </option>

                <option value="low">
                  Price: Low to High
                </option>

                <option value="high">
                  Price: High to Low
                </option>

                <option value="featured">
                  Featured First
                </option>

              </select>

            </div>

            {/* FILTER FOOTER */}

            <div className="flex flex-col md:flex-row justify-between items-center mt-5 gap-4">

              <p className="text-gray-600">
                Showing{" "}
                <span className="font-bold text-blue-700">
                  {sortedProperties.length}
                </span>{" "}
                properties
              </p>

              <button
                onClick={clearFilters}
                className="flex items-center gap-2 px-5 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition"
              >
                <X size={17} />
                Clear Filters
              </button>

            </div>

          </div>

          {/* LOADING */}

          {loading && (
            <div className="bg-white rounded-2xl shadow-lg py-12 text-center mb-8">

              <LoaderCircle
                size={35}
                className="animate-spin text-blue-700 mx-auto"
              />

              <p className="text-gray-500 mt-3">
                Loading latest properties...
              </p>

            </div>
          )}

          {/* API ERROR */}

          {apiError && !loading && (
            <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-xl p-4 mb-8 text-center">
              {apiError} Showing available properties instead.
            </div>
          )}

          {/* NO RESULT */}

          {!loading &&
          sortedProperties.length === 0 ? (

            <div className="bg-white rounded-2xl shadow-lg text-center py-20 px-5">

              <div className="text-5xl mb-4">
                🏠
              </div>

              <h2 className="text-3xl font-bold text-red-600">
                No Property Found
              </h2>

              <p className="text-gray-500 mt-3">
                Try changing your location, budget or property type.
              </p>

              <button
                onClick={clearFilters}
                className="mt-6 bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
              >
                Reset Filters
              </button>

            </div>

          ) : !loading ? (

            /* PROPERTY GRID */

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {sortedProperties.map((property) => {

                const propertyType =
                  property.type ||
                  property.propertyType ||
                  "";

                const displayPrice =
                  property.displayPrice ||
                  property.price;

                const propertyId =
                  property.id ||
                  property._id;

                return (
                  <div
                    key={propertyId}
                    className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
                  >

                    {/* IMAGE */}

                    <div className="relative overflow-hidden">

                      {property.images &&
                      property.images.length > 0 ? (

                        <img
                          src={property.images[0]}
                          alt={property.title}
                          className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                        />

                      ) : (

                        <div className="w-full h-64 bg-gray-200 flex items-center justify-center">

                          <div className="text-center text-gray-500">

                            <HomeIcon />

                            <p className="mt-2 text-sm">
                              No Image Available
                            </p>

                          </div>

                        </div>

                      )}

                      {property.verified && (
                        <span className="absolute top-3 left-3 bg-green-600 text-white px-3 py-1.5 rounded-full text-sm font-semibold">
                          ✓ Verified
                        </span>
                      )}

                      {property.featured && (
                        <span className="absolute top-3 right-3 bg-yellow-400 text-black px-3 py-1.5 rounded-full text-sm font-semibold">
                          ★ Featured
                        </span>
                      )}

                    </div>

                    {/* CONTENT */}

                    <div className="p-6">

                      <h2 className="text-2xl font-bold text-gray-900">
                        {property.title}
                      </h2>

                      <p className="text-blue-700 text-xl font-bold mt-2">
                        {displayPrice}
                      </p>

                      <div className="flex items-center gap-2 text-gray-500 mt-2">

                        <MapPin
                          size={17}
                          className="text-blue-600"
                        />

                        <span>
                          {property.location}
                        </span>

                      </div>

                      {/* INFO */}

                      <div className="grid grid-cols-3 gap-2 mt-5">

                        <div className="bg-gray-100 rounded-lg p-3 text-center">

                          <BedDouble
                            size={20}
                            className="mx-auto text-blue-600 mb-1"
                          />

                          <p className="font-bold">
                            {property.bedrooms || 0}
                          </p>

                          <p className="text-gray-500 text-xs">
                            {propertyType === "Plot"
                              ? "Plot"
                              : "BHK"}
                          </p>

                        </div>

                        <div className="bg-gray-100 rounded-lg p-3 text-center">

                          <Bath
                            size={20}
                            className="mx-auto text-blue-600 mb-1"
                          />

                          <p className="font-bold">
                            {property.bathrooms || 0}
                          </p>

                          <p className="text-gray-500 text-xs">
                            Bathroom
                          </p>

                        </div>

                        <div className="bg-gray-100 rounded-lg p-3 text-center">

                          <Ruler
                            size={20}
                            className="mx-auto text-blue-600 mb-1"
                          />

                          <p className="font-bold text-xs">
                            {property.area}
                          </p>

                          <p className="text-gray-500 text-xs">
                            Area
                          </p>

                        </div>

                      </div>

                      {/* TYPE */}

                      <div className="mt-4">

                        <span className="inline-block bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                          {propertyType}
                        </span>

                      </div>

                      {/* DETAILS */}

                      <Link
                        to={`/property/${propertyId}`}
                        className="mt-6 flex items-center justify-center gap-2 bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition font-semibold"
                      >
                        View Details
                        <ArrowRight size={18} />
                      </Link>

                    </div>

                  </div>
                );
              })}

            </div>

          ) : null}

        </div>

      </section>
    </>
  );
}

// Simple fallback icon
function HomeIcon() {
  return (
    <div className="text-4xl">
      🏠
    </div>
  );
}

export default Properties;