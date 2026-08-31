import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  CheckCircle,
  XCircle,
  Trash2,
  Home,
  Clock,
  Eye,
  LoaderCircle,
} from "lucide-react";

function AdminDashboard() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem(
    "propertyDoctorToken"
  );

  const fetchProperties = async () => {
    if (!token) {
      setError("Admin login required.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://property-doctor.onrender.com/api/admin/properties",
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
            "Failed to load admin properties"
        );
      }

      setProperties(
        Array.isArray(data.properties)
          ? data.properties
          : []
      );
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleAction = async (id, action) => {
    const confirmMessage = {
      approve:
        "Are you sure you want to approve this property?",
      reject:
        "Are you sure you want to reject this property?",
      delete:
        "Are you sure you want to permanently delete this property?",
    };

    if (
      !window.confirm(
        confirmMessage[action]
      )
    ) {
      return;
    }

    try {
      setActionLoading(`${action}-${id}`);

      const response = await fetch(
        `https://property-doctor.onrender.com/api/admin/properties/${id}/${action}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            `Failed to ${action} property`
        );
      }

      await fetchProperties();
    } catch (err) {
      alert(err.message);
    } finally {
      setActionLoading("");
    }
  };

  const pendingCount = properties.filter(
    (property) =>
      property.status === "pending"
  ).length;

  const approvedCount = properties.filter(
    (property) =>
      property.status === "approved"
  ).length;

  const rejectedCount = properties.filter(
    (property) =>
      property.status === "rejected"
  ).length;

  const soldCount = properties.filter(
    (property) =>
      property.listingStatus === "sold"
  ).length;

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gray-100 py-12 px-5">

        <div className="max-w-7xl mx-auto">

          {/* HEADER */}

          <div className="mb-10">

            <p className="text-blue-600 font-semibold uppercase text-sm">
              Administration
            </p>

            <h1 className="text-4xl font-bold text-gray-900 mt-2">
              Admin Dashboard
            </h1>

            <p className="text-gray-500 mt-3">
              Manage property listings and approvals.
            </p>

          </div>

          {/* ERROR */}

          {error && (
            <div className="mb-8 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
              {error}
            </div>
          )}

          {/* STATS */}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">

            <div className="bg-white rounded-2xl shadow-lg p-6">

              <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-xl flex items-center justify-center">
                <Clock size={25} />
              </div>

              <p className="text-gray-500 mt-4">
                Pending
              </p>

              <h2 className="text-3xl font-bold mt-1">
                {pendingCount}
              </h2>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">

              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                <CheckCircle size={25} />
              </div>

              <p className="text-gray-500 mt-4">
                Approved
              </p>

              <h2 className="text-3xl font-bold mt-1">
                {approvedCount}
              </h2>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">

              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                <XCircle size={25} />
              </div>

              <p className="text-gray-500 mt-4">
                Rejected
              </p>

              <h2 className="text-3xl font-bold mt-1">
                {rejectedCount}
              </h2>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">

              <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center">
                <Home size={25} />
              </div>

              <p className="text-gray-500 mt-4">
                Sold
              </p>

              <h2 className="text-3xl font-bold mt-1">
                {soldCount}
              </h2>

            </div>

          </div>

          {/* PROPERTY LIST */}

          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">

            <div className="flex items-center justify-between mb-6">

              <div>
                <h2 className="text-2xl font-bold">
                  All Property Listings
                </h2>

                <p className="text-gray-500 mt-1">
                  Review, approve or reject submitted properties.
                </p>
              </div>

            </div>

            {/* LOADING */}

            {loading ? (
              <div className="py-20 text-center">

                <LoaderCircle
                  size={36}
                  className="mx-auto animate-spin text-blue-700"
                />

                <p className="text-gray-500 mt-4">
                  Loading properties...
                </p>

              </div>
            ) : properties.length === 0 ? (

              <div className="border-2 border-dashed border-gray-200 rounded-2xl py-16 text-center">

                <Home
                  size={45}
                  className="mx-auto text-gray-300"
                />

                <h3 className="text-xl font-bold mt-4">
                  No Properties Found
                </h3>

                <p className="text-gray-500 mt-2">
                  No property listings are available.
                </p>

              </div>

            ) : (

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                {properties.map((property) => (

                  <div
                    key={property._id}
                    className="border rounded-2xl overflow-hidden hover:shadow-xl transition"
                  >

                    {/* IMAGE */}

                    {property.images?.length > 0 ? (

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

                      <h3 className="text-xl font-bold">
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

                      <div className="flex flex-wrap gap-2 mt-4">

                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700 capitalize">
                          {property.status}
                        </span>

                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 capitalize">
                          {property.listingStatus}
                        </span>

                      </div>

                      {/* OWNER */}

                      <div className="mt-4 p-3 bg-gray-50 rounded-xl">

                        <p className="text-sm font-semibold">
                          Owner / Dealer
                        </p>

                        <p className="text-gray-600 text-sm mt-1">
                          {property.ownerName}
                        </p>

                        <p className="text-gray-600 text-sm">
                          {property.ownerPhone}
                        </p>

                      </div>

                      {/* VIEW */}

                      {property.status === "approved" && (
                        <Link
                          to={`/property/${property._id}`}
                          className="mt-4 flex items-center justify-center gap-2 border border-blue-700 text-blue-700 py-3 rounded-lg hover:bg-blue-700 hover:text-white transition font-semibold"
                        >
                          <Eye size={18} />
                          View Property
                        </Link>
                      )}

                      {/* ACTIONS */}

                      <div className="grid grid-cols-3 gap-2 mt-3">

                        {property.status === "pending" && (
                          <>
                            <button
                              onClick={() =>
                                handleAction(
                                  property._id,
                                  "approve"
                                )
                              }
                              disabled={
                                actionLoading ===
                                `approve-${property._id}`
                              }
                              className="flex items-center justify-center gap-1 bg-green-600 text-white py-2.5 rounded-lg hover:bg-green-700 transition text-sm font-semibold disabled:opacity-50"
                            >
                              <CheckCircle size={16} />
                              Approve
                            </button>

                            <button
                              onClick={() =>
                                handleAction(
                                  property._id,
                                  "reject"
                                )
                              }
                              disabled={
                                actionLoading ===
                                `reject-${property._id}`
                              }
                              className="flex items-center justify-center gap-1 bg-red-600 text-white py-2.5 rounded-lg hover:bg-red-700 transition text-sm font-semibold disabled:opacity-50"
                            >
                              <XCircle size={16} />
                              Reject
                            </button>
                          </>
                        )}

                        <button
                          onClick={() =>
                            handleAction(
                              property._id,
                              "delete"
                            )
                          }
                          disabled={
                            actionLoading ===
                            `delete-${property._id}`
                          }
                          className="flex items-center justify-center gap-1 bg-gray-800 text-white py-2.5 rounded-lg hover:bg-gray-900 transition text-sm font-semibold disabled:opacity-50"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      </section>
    </>
  );
}

export default AdminDashboard;