import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  User,
  Mail,
  Phone,
  Lock,
  Briefcase,
  UserPlus,
} from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "broker",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        "https://property-doctor.onrender.com/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Registration failed"
        );
      }

      setSuccess(
        "Account created successfully! Redirecting..."
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        role: "broker",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gray-100 py-12 px-5">

        <div className="max-w-2xl mx-auto">

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10">

            {/* HEADER */}

            <div className="text-center mb-8">

              <div className="w-16 h-16 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <UserPlus size={32} />
              </div>

              <p className="text-blue-600 font-semibold uppercase text-sm">
                Join Property Doctor
              </p>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
                Create Your Account
              </h1>

              <p className="text-gray-500 mt-3">
                Register as a broker, dealer or property owner.
              </p>

            </div>

            {/* ERROR */}

            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
                {error}
              </div>
            )}

            {/* SUCCESS */}

            {success && (
              <div className="mb-6 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4">
                {success}
              </div>
            )}

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* NAME */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>

                <div className="relative">

                  <User
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600"
                  />

                </div>

              </div>

              {/* EMAIL */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <div className="relative">

                  <Mail
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    required
                    className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600"
                  />

                </div>

              </div>

              {/* PHONE */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mobile Number
                </label>

                <div className="relative">

                  <Phone
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter mobile number"
                    required
                    className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600"
                  />

                </div>

              </div>

              {/* ROLE */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  I am a
                </label>

                <div className="relative">

                  <Briefcase
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 bg-white outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="broker">
                      Property Broker
                    </option>

                    <option value="dealer">
                      Property Dealer
                    </option>

                    <option value="owner">
                      Property Owner
                    </option>
                  </select>

                </div>

              </div>

              {/* PASSWORD */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>

                <div className="relative">

                  <Lock
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                    minLength={6}
                    className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600"
                  />

                </div>

                <p className="text-xs text-gray-500 mt-2">
                  Password must contain at least 6 characters.
                </p>

              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-700 text-white py-4 rounded-xl hover:bg-blue-800 transition font-semibold text-lg disabled:opacity-60 flex items-center justify-center gap-2"
              >
                <UserPlus size={20} />

                {loading
                  ? "Creating Account..."
                  : "Create Account"}
              </button>

            </form>

            {/* LOGIN */}

            <div className="text-center mt-7 pt-6 border-t">

              <p className="text-gray-600">
                Already have an account?
              </p>

              <Link
                to="/login"
                className="inline-block mt-2 text-blue-700 font-semibold hover:underline"
              >
                Login Here
              </Link>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}

export default Register;