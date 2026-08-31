import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  Mail,
  Lock,
  LogIn,
  UserPlus,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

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

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://property-doctor.onrender.com/api/auth/loginS",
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
          data.message || "Login failed"
        );
      }

      // Save JWT token
      localStorage.setItem(
        "propertyDoctorToken",
        data.token
      );

      // Save user
      localStorage.setItem(
        "propertyDoctorUser",
        JSON.stringify(data.user)
      );

      // Dashboard par bhejo
      navigate("/dashboard");

    } catch (error) {
      setError(
        error.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gray-100 py-12 px-5">

        <div className="max-w-md mx-auto">

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">

            {/* HEADER */}

            <div className="text-center mb-8">

              <div className="w-16 h-16 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <LogIn size={32} />
              </div>

              <p className="text-blue-600 font-semibold uppercase text-sm">
                Property Partner
              </p>

              <h1 className="text-3xl font-bold text-gray-900 mt-2">
                Welcome Back
              </h1>

              <p className="text-gray-500 mt-3">
                Login to manage your property listings.
              </p>

            </div>

            {/* ERROR */}

            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
                {error}
              </div>
            )}

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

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
                    placeholder="Enter password"
                    required
                    className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600"
                  />

                </div>

              </div>

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-700 text-white py-4 rounded-xl hover:bg-blue-800 transition font-semibold text-lg disabled:opacity-60 flex items-center justify-center gap-2"
              >
                <LogIn size={20} />

                {loading
                  ? "Logging In..."
                  : "Login"}
              </button>

            </form>

            {/* REGISTER */}

            <div className="text-center mt-7 pt-6 border-t">

              <p className="text-gray-600">
                Don't have an account?
              </p>

              <Link
                to="/register"
                className="inline-flex items-center gap-2 mt-2 text-blue-700 font-semibold hover:underline"
              >
                <UserPlus size={18} />
                Create Account
              </Link>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}

export default Login;