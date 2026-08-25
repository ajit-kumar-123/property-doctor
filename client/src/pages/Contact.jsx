import { useState } from "react";
import Navbar from "../components/Navbar";

import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
} from "lucide-react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <>
      <Navbar />

      {/* HERO */}

      <section className="bg-blue-700 text-white py-20">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <p className="text-blue-200 uppercase tracking-wider font-semibold text-sm">
            Get In Touch
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mt-3">
            Contact Us
          </h1>

          <p className="mt-5 text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
            Have a property requirement? Our team is here
            to help you find the right property.
          </p>

        </div>

      </section>

      {/* CONTACT SECTION */}

      <section className="py-20 bg-gray-100">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-10">

            {/* FORM */}

            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">

              <p className="text-blue-600 font-semibold uppercase text-sm">
                Send Us A Message
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-8">
                How Can We Help You?
              </h2>

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                  className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600"
                />

                <select
                  required
                  className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600 bg-white"
                >
                  <option value="">
                    Select Requirement
                  </option>

                  <option value="buy">
                    I want to Buy Property
                  </option>

                  <option value="sell">
                    I want to Sell Property
                  </option>

                  <option value="rent">
                    I want to Rent Property
                  </option>

                  <option value="commercial">
                    Commercial Property
                  </option>

                  <option value="plot">
                    Residential Plot
                  </option>

                </select>

                <textarea
                  rows="5"
                  placeholder="Tell us about your requirement..."
                  required
                  className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-600"
                ></textarea>

                <button
                  type="submit"
                  className="w-full bg-blue-700 text-white py-4 rounded-xl hover:bg-blue-800 transition font-semibold flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Send Message
                </button>

                {submitted && (
                  <div className="bg-green-50 text-green-700 p-4 rounded-xl text-center font-medium">
                    ✓ Thank you! Your enquiry has been received.
                  </div>
                )}

              </form>

            </div>

            {/* CONTACT INFO */}

            <div>

              <div className="mb-6">

                <p className="text-blue-600 font-semibold uppercase text-sm">
                  Contact Information
                </p>

                <h2 className="text-3xl font-bold text-gray-900 mt-2">
                  Let's Talk About Your Property
                </h2>

                <p className="text-gray-600 mt-4 leading-7">
                  Whether you are buying, selling or looking
                  for a property, get in touch with our team.
                </p>

              </div>

              <div className="space-y-5">

                {/* PHONE */}

                <a
                  href="tel:+919999999999"
                  className="bg-white rounded-2xl shadow-lg p-6 flex gap-5 hover:shadow-xl transition"
                >

                  <div className="w-14 h-14 shrink-0 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center">
                    <Phone size={28} />
                  </div>

                  <div>
                    <h3 className="font-bold text-xl">
                      Phone
                    </h3>

                    <p className="text-gray-600 mt-1">
                      +91 99999 99999
                    </p>

                    <p className="text-blue-600 text-sm mt-1">
                      Call us for property assistance
                    </p>
                  </div>

                </a>

                {/* EMAIL */}

                <a
                  href="mailto:info@propertydoctor.com"
                  className="bg-white rounded-2xl shadow-lg p-6 flex gap-5 hover:shadow-xl transition"
                >

                  <div className="w-14 h-14 shrink-0 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center">
                    <Mail size={28} />
                  </div>

                  <div>
                    <h3 className="font-bold text-xl">
                      Email
                    </h3>

                    <p className="text-gray-600 mt-1">
                      info@propertydoctor.com
                    </p>

                    <p className="text-blue-600 text-sm mt-1">
                      Send us your requirements
                    </p>
                  </div>

                </a>

                {/* LOCATION */}

                <div className="bg-white rounded-2xl shadow-lg p-6 flex gap-5">

                  <div className="w-14 h-14 shrink-0 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center">
                    <MapPin size={28} />
                  </div>

                  <div>
                    <h3 className="font-bold text-xl">
                      Office Address
                    </h3>

                    <p className="text-gray-600 mt-1">
                      Lucknow, Uttar Pradesh
                    </p>

                    <p className="text-blue-600 text-sm mt-1">
                      Visit us for property consultation
                    </p>
                  </div>

                </div>

                {/* TIMING */}

                <div className="bg-white rounded-2xl shadow-lg p-6 flex gap-5">

                  <div className="w-14 h-14 shrink-0 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center">
                    <Clock size={28} />
                  </div>

                  <div>
                    <h3 className="font-bold text-xl">
                      Office Timing
                    </h3>

                    <p className="text-gray-600 mt-1">
                      Monday - Saturday
                    </p>

                    <p className="text-blue-600 text-sm mt-1">
                      9:00 AM - 7:00 PM
                    </p>
                  </div>

                </div>

              </div>

              {/* WHATSAPP CTA */}

              <a
                href="https://wa.me/917800340223"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-3 bg-green-600 text-white py-4 rounded-xl font-semibold hover:bg-green-700 transition"
              >
                <MessageCircle size={22} />
                Chat With Us on WhatsApp
              </a>

            </div>

          </div>

        </div>

      </section>

      {/* MAP */}

      <section className="pb-20 bg-gray-100">

        <div className="max-w-7xl mx-auto px-6">

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

            <div className="p-6">

              <h2 className="text-2xl font-bold">
                Find Our Location
              </h2>

              <p className="text-gray-500 mt-2">
                Lucknow, Uttar Pradesh
              </p>

            </div>

            <iframe
              title="Property Doctor Location"
              src="https://maps.google.com/maps?q=Lucknow&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[450px]"
              loading="lazy"
            ></iframe>

          </div>

        </div>

      </section>

    </>
  );
}

export default Contact;