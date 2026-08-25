import {
  ShieldCheck,
  Users,
  Home,
  Award,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

function About() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Verified Properties",
      description:
        "We focus on providing reliable and verified property options for our customers.",
    },
    {
      icon: Users,
      title: "Expert Guidance",
      description:
        "Our property experts help you understand your options and make better decisions.",
    },
    {
      icon: Home,
      title: "Wide Property Options",
      description:
        "Explore residential and commercial properties including houses, apartments, plots and offices.",
    },
    {
      icon: Award,
      title: "Trusted Service",
      description:
        "We aim to make the property buying and selling experience simple and transparent.",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO */}

      <section className="bg-blue-700 text-white py-20">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <p className="text-blue-200 uppercase tracking-wider font-semibold text-sm">
            About Property Doctor
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mt-3">
            Your Trusted Property Partner
          </h1>

          <p className="max-w-2xl mx-auto text-blue-100 text-lg mt-6 leading-8">
            We help people discover residential and commercial
            properties with transparency, guidance and confidence.
          </p>

        </div>

      </section>

      {/* ABOUT */}

      <section className="py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* LEFT */}

            <div>

              <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
                Who We Are
              </p>

              <h2 className="text-4xl font-bold text-gray-900 mt-2">
                Making Property Decisions Simple
              </h2>

              <p className="text-gray-600 mt-6 leading-8">
                Property Doctor is a property platform designed to
                help buyers, sellers and investors explore property
                opportunities in a simple and transparent way.
              </p>

              <p className="text-gray-600 mt-4 leading-8">
                Whether you are looking for a residential home,
                apartment, villa, plot or commercial property, our
                goal is to make your property search easier and more
                convenient.
              </p>

              {/* POINTS */}

              <div className="mt-7 space-y-4">

                <div className="flex items-center gap-3">
                  <CheckCircle
                    className="text-blue-600"
                    size={22}
                  />

                  <span className="text-gray-700">
                    Transparent property information
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle
                    className="text-blue-600"
                    size={22}
                  />

                  <span className="text-gray-700">
                    Residential & commercial properties
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle
                    className="text-blue-600"
                    size={22}
                  />

                  <span className="text-gray-700">
                    Professional property guidance
                  </span>
                </div>

              </div>

            </div>

            {/* RIGHT CARD */}

            <div className="bg-white rounded-3xl shadow-xl p-8">

              <div className="grid grid-cols-2 gap-5">

                <div className="bg-blue-50 rounded-2xl p-6 text-center">

                  <h3 className="text-4xl font-bold text-blue-700">
                    500+
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Properties
                  </p>

                </div>

                <div className="bg-blue-50 rounded-2xl p-6 text-center">

                  <h3 className="text-4xl font-bold text-blue-700">
                    300+
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Happy Clients
                  </p>

                </div>

                <div className="bg-blue-50 rounded-2xl p-6 text-center">

                  <h3 className="text-4xl font-bold text-blue-700">
                    10+
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Years Experience
                  </p>

                </div>

                <div className="bg-blue-50 rounded-2xl p-6 text-center">

                  <h3 className="text-4xl font-bold text-blue-700">
                    100%
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Customer Focus
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* WHY US */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center max-w-2xl mx-auto mb-12">

            <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
              Why Property Doctor
            </p>

            <h2 className="text-4xl font-bold text-gray-900 mt-2">
              Why Choose Us?
            </h2>

            <p className="text-gray-500 mt-4">
              We are focused on providing a simple and
              trustworthy property experience.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {features.map((item, index) => {

              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl p-7 border hover:shadow-xl hover:-translate-y-1 transition"
                >

                  <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center">

                    <Icon size={28} />

                  </div>

                  <h3 className="text-xl font-bold mt-5">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 mt-3 leading-7">
                    {item.description}
                  </p>

                </div>
              );

            })}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-20 bg-blue-700 text-white">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-3xl md:text-4xl font-bold">
            Looking for Your Dream Property?
          </h2>

          <p className="text-blue-100 mt-4 text-lg">
            Explore our property collection and find a
            property that matches your requirements.
          </p>

          <Link
            to="/properties"
            className="inline-flex items-center gap-2 mt-8 bg-white text-blue-700 px-7 py-3.5 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Explore Properties
            <ArrowRight size={20} />
          </Link>

        </div>

      </section>

    </div>
  );
}

export default About;