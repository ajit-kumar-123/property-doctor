import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  PlusCircle,
  Home,
  Clock,
  CheckCircle,
  XCircle,
  IndianRupee,
  LoaderCircle,
} from "lucide-react";

function Dashboard() {
  const [user, setUser] = useState(null);

  const [properties, setProperties] = useState([]);

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    sold: 0,
    rented: 0,
  });

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const savedUser =
      localStorage.getItem("propertyDoctorUser");

    if (!savedUser) {
      setError("Please login again.");
      setLoading(false);
      return;
    }

    try {
      setUser(JSON.parse(savedUser));
    } catch {
      setError("Invalid user session.");
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const fetchMyProperties = async () => {
      const token = localStorage.getItem(
        "propertyDoctorToken"
      );

      if (!token) {
        setError("Login session not found.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://property-doctor.onrender.com/api/properties/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to load your properties"
          );
        }

        setProperties(
          Array.isArray(data.properties)
            ? data.properties
            : []
        );

        setStats(
          data.stats || {
            total: 0,
            pending: 0,
            approved: 0,
            rejected: 0,
            sold: 0,
            rented: 0,
          }
        );
      } catch (err) {
        console.error(
          "Dashboard fetch error:",
          err
        );

        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMyProperties();
  }, []);

  const getStatusStyle = (status) => {
    if (status === "approved") {
      return "bg-green-100 text-green-700";
    }

    if (status === "rejected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  const getListingStyle = (status) => {
    if (status === "sold") {
      return "bg-red-100 text-red-700";
    }

    if (status === "rented") {
      return "bg-purple-100 text-purple-700";
    }

    return "bg-blue-100 text-blue-700";
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gray-100 py-12 px-5">

        <div className="max-w-7xl mx-auto">

          {/* HEADER */}

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">

            <div>

              <p className="text-blue-600 font-semibold uppercase text-sm">
                Partner Dashboard
              </p>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                Welcome, {user?.name || "Partner"} 👋
              </h1>

              <p className="text-gray-500 mt-2">
                Manage your property listings from one place.
              </p>

            </div>

            <Link
              to="/add-property"
              className="flex items-center justify-center gap-2 bg-blue-700 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-blue-800 transition"
            >
              <PlusCircle size={20} />
              Add New Property
            </Link>

          </div>

          {/* ERROR */}

          {error && (
            <div className="mb-8 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
              {error}
            </div>
          )}

          {/* LOADING */}

          {loading ? (
            <div className="bg-white rounded-2xl shadow-lg py-20 text-center">

              <LoaderCircle
                size={38}
                className="mx-auto animate-spin text-blue-700"
              />

              <p className="text-gray-500 mt-4">
                Loading your properties...
              </p>

            </div>
          ) : (
            <>
              {/* STATS */}

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">

                {/* TOTAL */}

                <div className="bg-white rounded-2xl shadow-lg p-5">

                  <div className="w-11 h-11 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center">
                    <Home size={23} />
                  </div>

                  <p className="text-gray-500 text-sm mt-4">
                    Total
                  </p>

                  <h2 className="text-3xl font-bold mt-1">
                    {stats.total}
                  </h2>

                </div>

                {/* PENDING */}

                <div className="bg-white rounded-2xl shadow-lg p-5">

                  <div className="w-11 h-11 bg-yellow-50 text-yellow-600 rounded-xl flex items-center justify-center">
                    <Clock size={23} />
                  </div>

                  <p className="text-gray-500 text-sm mt-4">
                    Pending
                  </p>

                  <h2 className="text-3xl font-bold mt-1">
                    {stats.pending}
                  </h2>

                </div>

                {/* APPROVED */}

                <div className="bg-white rounded-2xl shadow-lg p-5">

                  <div className="w-11 h-11 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                    <CheckCircle size={23} />
                  </div>

                  <p className="text-gray-500 text-sm mt-4">
                    Approved
                  </p>

                  <h2 className="text-3xl font-bold mt-1">
                    {stats.approved}
                  </h2>

                </div>

                {/* REJECTED */}

                <div className="bg-white rounded-2xl shadow-lg p-5">

                  <div className="w-11 h-11 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                    <XCircle size={23} />
                  </div>

                  <p className="text-gray-500 text-sm mt-4">
                    Rejected
                  </p>

                  <h2 className="text-3xl font-bold mt-1">
                    {stats.rejected}
                  </h2>

                </div>

                {/* SOLD */}

                <div className="bg-white rounded-2xl shadow-lg p-5">

                  <div className="w-11 h-11 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
                    <IndianRupee size={23} />
                  </div>

                  <p className="text-gray-500 text-sm mt-4">
                    Sold
                  </p>

                  <h2 className="text-3xl font-bold mt-1">
                    {stats.sold}
                  </h2>

                </div>

                {/* RENTED */}

                <div className="bg-white rounded-2xl shadow-lg p-5">

                  <div className="w-11 h-11 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                    <Home size={23} />
                  </div>

                  <p className="text-gray-500 text-sm mt-4">
                    Rented
                  </p>

                  <h2 className="text-3xl font-bold mt-1">
                    {stats.rented}
                  </h2>

                </div>

              </div>

              {/* MY PROPERTIES */}

              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

                  <div>

                    <h2 className="text-2xl font-bold text-gray-900">
                      My Properties
                    </h2>

                    <p className="text-gray-500 mt-1">
                      Properties submitted from your account.
                    </p>

                  </div>

                  <Link
                    to="/add-property"
                    className="inline-flex items-center justify-center gap-2 bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-800 transition"
                  >
                    <PlusCircle size={18} />
                    Add Property
                  </Link>

                </div>

                {properties.length === 0 ? (

                  <div className="border-2 border-dashed border-gray-200 rounded-2xl py-16 text-center">

                    <div className="w-16 h-16 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Home size={30} />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900">
                      No Properties Yet
                    </h3>

                    <p className="text-gray-500 mt-2 max-w-md mx-auto">
                      Add your first property to start building your listing portfolio.
                    </p>

                    <Link
                      to="/add-property"
                      className="inline-flex items-center gap-2 mt-6 bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-800 transition"
                    >
                      <PlusCircle size={19} />
                      Add Your First Property
                    </Link>

                  </div>

                ) : (

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {properties.map((property) => (

                      <div
                        key={property._id}
                        className="border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition"
                      >

                        {/* IMAGE */}

                        {property.images &&
                        property.images.length > 0 ? (

                          <img
                            src={property.images[0]}
                            alt={property.title}
                            className="w-full h-52 object-cover"
                          />

                        ) : (

                          <div className="w-full h-52 bg-gray-100 flex items-center justify-center">
                            <span className="text-5xl">
                              🏠
                            </span>
                          </div>

                        )}

                        <div className="p-5">

                          <h3 className="text-xl font-bold text-gray-900">
                            {property.title}
                          </h3>

                          <p className="text-gray-500 text-sm mt-2">
                            📍 {property.location}
                          </p>

                          <p className="text-blue-700 text-xl font-bold mt-3">
                            ₹
                            {Number(
                              property.price || 0
                            ).toLocaleString("en-IN")}
                          </p>

                          {/* STATUS */}

                          <div className="flex flex-wrap gap-2 mt-4">

                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusStyle(
                                property.status
                              )}`}
                            >
                              {property.status}
                            </span>

                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getListingStyle(
                                property.listingStatus
                              )}`}
                            >
                              {property.listingStatus}
                            </span>

                          </div>

                          {/* DETAILS */}

                          <div className="grid grid-cols-3 gap-2 mt-4 text-center text-sm">

                            <div className="bg-gray-50 rounded-lg p-2">
                              <p className="font-bold">
                                {property.bedrooms || 0}
                              </p>
                              <p className="text-gray-500 text-xs">
                                Beds
                              </p>
                            </div>

                            <div className="bg-gray-50 rounded-lg p-2">
                              <p className="font-bold">
                                {property.bathrooms || 0}
                              </p>
                              <p className="text-gray-500 text-xs">
                                Bath
                              </p>
                            </div>

                            <div className="bg-gray-50 rounded-lg p-2">
                              <p className="font-bold text-xs">
                                {property.area}
                              </p>
                              <p className="text-gray-500 text-xs">
                                Area
                              </p>
                            </div>

                          </div>

                          {/* VIEW */}

                          {property.status === "approved" && (
                            <Link
                              to={`/property/${property._id}`}
                              className="block mt-5 text-center bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition font-semibold"
                            >
                              View Property
                            </Link>
                          )}

                        </div>

                      </div>

                    ))}

                  </div>

                )}

              </div>
            </>
          )}

        </div>

      </section>
    </>
  );
}

export default Dashboard;