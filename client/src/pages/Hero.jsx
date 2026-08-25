import { Link } from "react-router-dom";
import {
  Search,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

import heroImage from "../assets/images/hero.png";

function Hero() {
  return (
    <section
      className="relative min-h-[90vh] bg-cover bg-center flex items-center"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      {/* DARK OVERLAY */}

      <div className="absolute inset-0 bg-black/55"></div>

      {/* GRADIENT */}

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>

      {/* CONTENT */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-20">

        <div className="max-w-4xl">

          {/* SMALL TITLE */}

          <div className="flex items-center gap-2 mb-5">

            <span className="h-px w-10 bg-yellow-400"></span>

            <p className="text-yellow-400 uppercase tracking-[3px] font-semibold text-sm">
              Welcome to Property Doctor
            </p>

          </div>

          {/* MAIN HEADING */}

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">

            Find Your

            <br />

            <span className="text-yellow-400">
              Dream Property
            </span>

          </h1>

          {/* DESCRIPTION */}

          <p className="text-gray-200 text-base md:text-xl mt-6 max-w-2xl leading-8">
            Buy, Sell & Rent residential and commercial
            properties with complete trust, transparency
            and expert guidance.
          </p>

          {/* TRUST POINTS */}

          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6">

            <div className="flex items-center gap-2 text-white">
              <CheckCircle
                size={18}
                className="text-yellow-400"
              />
              Verified Properties
            </div>

            <div className="flex items-center gap-2 text-white">
              <CheckCircle
                size={18}
                className="text-yellow-400"
              />
              Expert Guidance
            </div>

            <div className="flex items-center gap-2 text-white">
              <CheckCircle
                size={18}
                className="text-yellow-400"
              />
              Trusted Service
            </div>

          </div>

          {/* BUTTONS */}

          <div className="flex flex-wrap gap-4 mt-9">

            <Link
              to="/properties"
              className="inline-flex items-center gap-2 bg-yellow-400 text-black px-7 md:px-8 py-3.5 md:py-4 rounded-lg font-bold hover:bg-yellow-300 transition"
            >
              <Search size={20} />

              Explore Properties

              <ArrowRight size={20} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-7 md:px-8 py-3.5 md:py-4 rounded-lg font-bold hover:bg-white hover:text-black transition"
            >
              Contact Us

              <ArrowRight size={20} />
            </Link>

          </div>

          {/* STATS */}

          <div className="grid grid-cols-3 gap-5 md:gap-10 mt-14 max-w-2xl">

            <div className="border-l-2 border-yellow-400 pl-4">

              <h2 className="text-white text-2xl md:text-3xl font-bold">
                500+
              </h2>

              <p className="text-gray-300 text-sm md:text-base mt-1">
                Properties
              </p>

            </div>

            <div className="border-l-2 border-yellow-400 pl-4">

              <h2 className="text-white text-2xl md:text-3xl font-bold">
                300+
              </h2>

              <p className="text-gray-300 text-sm md:text-base mt-1">
                Happy Clients
              </p>

            </div>

            <div className="border-l-2 border-yellow-400 pl-4">

              <h2 className="text-white text-2xl md:text-3xl font-bold">
                10+
              </h2>

              <p className="text-gray-300 text-sm md:text-base mt-1">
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