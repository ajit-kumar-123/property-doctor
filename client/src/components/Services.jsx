import {
  Home,
  Building2,
  KeyRound,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";

function Services() {
  const services = [
    {
      icon: KeyRound,
      title: "Property Consultation",
      desc: "Professional guidance to help you choose the right property according to your requirements and budget.",
    },
    {
      icon: BadgeCheck,
      title: "Verified Properties",
      desc: "Explore verified properties with transparent information so you can make confident decisions.",
    },
    {
      icon: Home,
      title: "Residential Properties",
      desc: "Find premium flats, villas, independent houses and residential plots in prime locations.",
    },
    {
      icon: Building2,
      title: "Commercial Properties",
      desc: "Discover shops, offices, showrooms and commercial spaces suitable for your business.",
    },
  ];

  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION HEADER */}

        <div className="text-center max-w-2xl mx-auto mb-14">

          <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
            What We Offer
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
            Our Services
          </h2>

          <p className="text-gray-500 mt-4 leading-7">
            From finding the right property to making a
            confident decision, Property Doctor is here to
            guide you at every step.
          </p>

        </div>

        {/* SERVICE CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {services.map((service, index) => {

            const Icon = service.icon;

            return (
              <div
                key={index}
                className="group bg-gray-50 border border-gray-100 rounded-2xl p-7 hover:bg-blue-700 hover:border-blue-700 hover:shadow-2xl transition-all duration-300"
              >

                {/* ICON */}

                <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-blue-100 text-blue-700 group-hover:bg-white/20 group-hover:text-white transition-all duration-300">

                  <Icon size={34} />

                </div>

                {/* TITLE */}

                <h3 className="text-xl font-bold text-gray-900 group-hover:text-white mt-6 mb-3 transition">

                  {service.title}

                </h3>

                {/* DESCRIPTION */}

                <p className="text-gray-600 group-hover:text-blue-50 leading-7 transition">

                  {service.desc}

                </p>

                {/* LEARN MORE */}

                <div className="flex items-center gap-2 mt-6 text-blue-700 group-hover:text-white font-semibold transition">

                  <span>Learn More</span>

                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />

                </div>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default Services;