import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function AddProperty() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem(
      "propertyDoctorUser"
    );

    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    propertyType: "",
    purpose: "Sale",
    price: "",
    bedrooms: 0,
    bathrooms: 0,
    area: "",
    ownerName: user?.name || "",
    ownerPhone: user?.phone || "",
    ownerEmail: user?.email || "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem(
      "propertyDoctorToken"
    );

    if (!token) {
      alert("Your login session has expired. Please login again.");
      navigate("/login");
      return;
    }

    setLoading(true);
    setSubmitted(false);
    setError("");

    try {
      const response = await fetch(
        "https://property-doctor.onrender.com/api/properties",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,

            price: Number(formData.price),
            bedrooms: Number(formData.bedrooms),
            bathrooms: Number(formData.bathrooms),

            images: [],
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem(
            "propertyDoctorToken"
          );

          localStorage.removeItem(
            "propertyDoctorUser"
          );

          navigate("/login");

          return;
        }

        throw new Error(
          data.message ||
            "Property submission failed"
        );
      }

      setSubmitted(true);

      setFormData({
        title: "",
        description: "",
        location: "",
        propertyType: "",
        purpose: "Sale",
        price: "",
        bedrooms: 0,
        bathrooms: 0,
        area: "",
        ownerName: user?.name || "",
        ownerPhone: user?.phone || "",
        ownerEmail: user?.email || "",
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 1800);

    } catch (err) {
      console.error(
        "Property submission error:",
        err
      );

      setError(
        err.message ||
          "Something went wrong while submitting property."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gray-100 py-12 px-5">

        <div className="max-w-5xl mx-auto">

          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">

            {/* HEADER */}

            <div className="mb-8">

              <p className="text-blue-600 font-semibold uppercase text-sm">
                Property Listing
              </p>

              <h1 className="text-4xl font-bold text-gray-900 mt-2">
                Add Your Property
              </h1>

              <p className="text-gray-500 mt-3">
                Submit your property for admin approval.
              </p>

            </div>

            {/* ERROR */}

            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
                {error}
              </div>
            )}

            {/* SUCCESS */}

            {submitted && (
              <div className="mb-8 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4">

                <p className="font-bold">
                  Property submitted successfully! ✅
                </p>

                <p className="text-sm mt-1">
                  Your property is now pending admin approval.
                </p>

              </div>
            )}

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="space-y-8"
            >

              {/* PROPERTY DETAILS */}

              <div>

                <h2 className="text-2xl font-bold mb-5">
                  Property Details
                </h2>

                <div className="grid md:grid-cols-2 gap-5">

                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Property Title"
                    required
                    className="border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600"
                  />

                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Location"
                    required
                    className="border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600"
                  />

                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    required
                    className="border rounded-xl p-4 bg-white outline-none focus:ring-2 focus:ring-blue-600"
                  >

                    <option value="">
                      Select Property Type
                    </option>

                    <option value="Apartment">
                      Apartment
                    </option>

                    <option value="Villa">
                      Villa
                    </option>

                    <option value="Plot">
                      Plot
                    </option>

                    <option value="Independent House">
                      Independent House
                    </option>

                    <option value="Commercial">
                      Commercial
                    </option>

                    <option value="Penthouse">
                      Penthouse
                    </option>

                  </select>

                  <select
                    name="purpose"
                    value={formData.purpose}
                    onChange={handleChange}
                    className="border rounded-xl p-4 bg-white outline-none focus:ring-2 focus:ring-blue-600"
                  >

                    <option value="Sale">
                      For Sale
                    </option>

                    <option value="Rent">
                      For Rent
                    </option>

                  </select>

                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Price"
                    required
                    min="0"
                    className="border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600"
                  />

                  <input
                    type="text"
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                    placeholder="Area e.g. 1500 sq.ft"
                    required
                    className="border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600"
                  />

                  <input
                    type="number"
                    name="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleChange}
                    placeholder="Bedrooms"
                    min="0"
                    className="border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600"
                  />

                  <input
                    type="number"
                    name="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleChange}
                    placeholder="Bathrooms"
                    min="0"
                    className="border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600"
                  />

                </div>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Property Description"
                  rows="6"
                  required
                  className="w-full border rounded-xl p-4 mt-5 outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                />

              </div>

              {/* OWNER DETAILS */}

              <div>

                <h2 className="text-2xl font-bold mb-5">
                  Owner / Dealer Details
                </h2>

                <div className="grid md:grid-cols-3 gap-5">

                  <input
                    type="text"
                    name="ownerName"
                    value={formData.ownerName}
                    onChange={handleChange}
                    placeholder="Owner / Dealer Name"
                    required
                    className="border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600"
                  />

                  <input
                    type="tel"
                    name="ownerPhone"
                    value={formData.ownerPhone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    required
                    className="border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600"
                  />

                  <input
                    type="email"
                    name="ownerEmail"
                    value={formData.ownerEmail}
                    onChange={handleChange}
                    placeholder="Email Address"
                    className="border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600"
                  />

                </div>

              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-700 text-white py-4 rounded-xl hover:bg-blue-800 transition font-semibold text-lg disabled:opacity-60"
              >
                {loading
                  ? "Submitting Property..."
                  : "Submit Property for Approval"}
              </button>

            </form>

          </div>

        </div>

      </section>
    </>
  );
}

export default AddProperty;