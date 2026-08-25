import { useState } from "react";
import {
  User,
  Phone,
  Mail,
  MessageSquare,
  CheckCircle,
  Send,
  MessageCircle,
} from "lucide-react";

function InquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, phone, email, message } = formData;

    if (!name || !phone || !email) {
      alert("Please fill all required fields.");
      return;
    }

    // Property Doctor WhatsApp number
    const whatsappNumber = "7800340223";

    const whatsappMessage = `
Hello Property Doctor,

I am interested in a property.

Name: ${name}
Mobile: ${phone}
Email: ${email}

Message:
${message || "I would like to know more about this property."}
    `.trim();

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    // Success message
    setSubmitted(true);

    // Clear form
    setFormData({
      name: "",
      phone: "",
      email: "",
      message: "",
    });

    // Open WhatsApp
    window.open(whatsappURL, "_blank");
  };

  return (
    <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-10">

      {/* HEADER */}

      <div className="mb-8">

        <p className="text-blue-600 font-semibold uppercase text-sm">
          Get In Touch
        </p>

        <h2 className="text-3xl font-bold text-gray-900 mt-1">
          Book a Site Visit
        </h2>

        <p className="text-gray-500 mt-2">
          Interested in this property? Fill in your details
          and our property expert will contact you.
        </p>

      </div>

      {/* SUCCESS */}

      {submitted && (
        <div className="mb-6 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 flex items-center gap-3">

          <CheckCircle size={24} />

          <div>
            <p className="font-bold">
              Inquiry Sent Successfully!
            </p>

            <p className="text-sm">
              WhatsApp has been opened with your enquiry.
            </p>
          </div>

        </div>
      )}

      {/* FORM */}

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-6"
      >

        {/* NAME */}

        <div>

          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Full Name *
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
              placeholder="Enter your name"
              required
              className="w-full border border-gray-200 rounded-lg py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600"
            />

          </div>

        </div>

        {/* PHONE */}

        <div>

          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Mobile Number *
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
              className="w-full border border-gray-200 rounded-lg py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600"
            />

          </div>

        </div>

        {/* EMAIL */}

        <div className="md:col-span-2">

          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address *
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
              className="w-full border border-gray-200 rounded-lg py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600"
            />

          </div>

        </div>

        {/* MESSAGE */}

        <div className="md:col-span-2">

          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Message
          </label>

          <div className="relative">

            <MessageSquare
              size={20}
              className="absolute left-4 top-4 text-gray-400"
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              placeholder="Tell us what you are looking for..."
              className="w-full border border-gray-200 rounded-lg py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600 resize-none"
            />

          </div>

        </div>

        {/* BUTTONS */}

        <div className="md:col-span-2 grid sm:grid-cols-2 gap-4">

          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-blue-700 text-white py-4 rounded-lg hover:bg-blue-800 transition font-semibold"
          >
            <Send size={20} />
            Send Inquiry
          </button>

          <a
            href="https://wa.me/917800340223"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-green-600 text-white py-4 rounded-lg hover:bg-green-700 transition font-semibold"
          >
            <MessageCircle size={20} />
            WhatsApp Direct
          </a>

        </div>

      </form>

    </section>
  );
}

export default InquiryForm;