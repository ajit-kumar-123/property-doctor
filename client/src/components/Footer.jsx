import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUp,
} from "lucide-react";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gray-950 text-white">

      {/* MAIN FOOTER */}

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* BRAND */}

          <div>

            <Link
              to="/"
              className="text-3xl font-extrabold"
            >
              <span className="text-blue-500">
                Property
              </span>
              <span className="text-white">
                Doctor
              </span>
            </Link>

            <p className="text-gray-400 mt-5 leading-7">
              Your trusted property partner for buying,
              selling and discovering residential and
              commercial properties.
            </p>

            <p className="text-gray-500 text-sm mt-5">
              Find the right property with confidence.
            </p>

          </div>

          {/* QUICK LINKS */}

          <div>

            <h3 className="text-xl font-bold mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">

              <Link
                to="/"
                className="text-gray-400 hover:text-white transition"
              >
                Home
              </Link>

              <Link
                to="/properties"
                className="text-gray-400 hover:text-white transition"
              >
                Properties
              </Link>

              <Link
                to="/about"
                className="text-gray-400 hover:text-white transition"
              >
                About Us
              </Link>

              <Link
                to="/contact"
                className="text-gray-400 hover:text-white transition"
              >
                Contact Us
              </Link>

            </div>

          </div>

          {/* PROPERTY */}

          <div>

            <h3 className="text-xl font-bold mb-5">
              Property
            </h3>

            <div className="flex flex-col gap-3">

              <Link
                to="/properties?type=Apartment"
                className="text-gray-400 hover:text-white transition"
              >
                Apartments
              </Link>

              <Link
                to="/properties?type=Villa"
                className="text-gray-400 hover:text-white transition"
              >
                Villas
              </Link>

              <Link
                to="/properties?type=Plot"
                className="text-gray-400 hover:text-white transition"
              >
                Residential Plots
              </Link>

              <Link
                to="/properties?type=Commercial"
                className="text-gray-400 hover:text-white transition"
              >
                Commercial
              </Link>

              <Link
                to="/properties?type=Penthouse"
                className="text-gray-400 hover:text-white transition"
              >
                Penthouses
              </Link>

            </div>

          </div>

          {/* CONTACT */}

          <div>

            <h3 className="text-xl font-bold mb-5">
              Contact Us
            </h3>

            <div className="space-y-4">

              <a
                href="tel:+917800340223"
                className="flex items-start gap-3 text-gray-400 hover:text-white transition"
              >
                <Phone
                  size={20}
                  className="text-blue-500 mt-1 shrink-0"
                />

                <span>
                  +91 7800340223
                </span>

              </a>

              <a
                href="mailto:info@propertydoctor.com"
                className="flex items-start gap-3 text-gray-400 hover:text-white transition"
              >
                <Mail
                  size={20}
                  className="text-blue-500 mt-1 shrink-0"
                />

                <span>
                  info@propertydoctor.com
                </span>

              </a>

              <div className="flex items-start gap-3 text-gray-400">

                <MapPin
                  size={20}
                  className="text-blue-500 mt-1 shrink-0"
                />

                <span>
                  Lucknow, Uttar Pradesh
                </span>

              </div>

            </div>

            {/* WHATSAPP */}

            <a
              href="https://wa.me/917800340223"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700 transition font-semibold"
            >
              <MessageCircle size={19} />
              WhatsApp Us
            </a>

          </div>

        </div>

      </div>

      {/* BOTTOM */}

      <div className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-6 py-6">

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            <p className="text-gray-500 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Property Doctor.
              All rights reserved.
            </p>

            <div className="flex items-center gap-5">

              <Link
                to="/"
                className="text-gray-500 hover:text-white text-sm transition"
              >
                Privacy Policy
              </Link>

              <Link
                to="/"
                className="text-gray-500 hover:text-white text-sm transition"
              >
                Terms & Conditions
              </Link>

              {/* BACK TO TOP */}

              <button
                onClick={scrollToTop}
                className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center hover:bg-blue-600 transition"
                title="Back to top"
              >
                <ArrowUp size={19} />
              </button>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;