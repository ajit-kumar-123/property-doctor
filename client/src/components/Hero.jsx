import { Link } from "react-router-dom";
import heroImage from "../assets/images/hero.png";

function Hero() {
  return (
    <section
      className="relative min-h-[700px] md:h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 w-full">

        <div className="max-w-3xl">

          {/* Small Heading */}

          <p className="text-yellow-400 uppercase tracking-[2px] sm:tracking-[3px] font-semibold text-sm sm:text-base mb-4">
            Welcome to Property Doctor
          </p>

          {/* Main Heading */}

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-[1.1]">

            Find Your
            <br />

            <span className="text-yellow-400">
              Dream Property
            </span>

          </h1>

          {/* Description */}

          <p className="text-gray-200 text-base sm:text-lg mt-6 max-w-2xl leading-7">
            Buy, Sell & Rent Residential and Commercial
            Properties with complete trust and transparency.
          </p>

          {/* Buttons */}

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 mt-8 md:mt-10">

            <Link
              to="/properties"
              className="bg-yellow-400 text-black px-7 sm:px-8 py-4 rounded-lg font-semibold text-center hover:bg-yellow-300 transition"
            >
              Explore Properties
            </Link>

            <Link
              to="/contact"
              className="border-2 border-white text-white px-7 sm:px-8 py-4 rounded-lg font-semibold text-center hover:bg-white hover:text-black transition"
            >
              Contact Us
            </Link>

          </div>

          {/* Stats */}

          <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-10 md:mt-14 max-w-xl">

            <div>
              <h2 className="text-white text-2xl sm:text-3xl font-bold">
                500+
              </h2>

              <p className="text-gray-300 text-sm sm:text-base">
                Properties
              </p>
            </div>

            <div>
              <h2 className="text-white text-2xl sm:text-3xl font-bold">
                300+
              </h2>

              <p className="text-gray-300 text-sm sm:text-base">
                Happy Clients
              </p>
            </div>

            <div>
              <h2 className="text-white text-2xl sm:text-3xl font-bold">
                10+
              </h2>

              <p className="text-gray-300 text-sm sm:text-base">
                Years Experience
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;