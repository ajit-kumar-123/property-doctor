import {
  BadgeCheck,
  IndianRupee,
  Users,
  FileCheck,
  ArrowRight,
} from "lucide-react";

function WhyChooseUs() {
  const features = [
    {
      title: "Verified Properties",
      description:
        "Explore verified residential and commercial properties with reliable information.",
      icon: BadgeCheck,
    },
    {
      title: "Best Price",
      description:
        "Get competitive property deals with clear and transparent pricing.",
      icon: IndianRupee,
    },
    {
      title: "Expert Support",
      description:
        "Get professional guidance from experienced property consultants.",
      icon: Users,
    },
    {
      title: "Easy Documentation",
      description:
        "Get assistance with documentation and the property buying process.",
      icon: FileCheck,
    },
  ];

  return (
    <section className="py-20 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}

        <div className="text-center max-w-2xl mx-auto mb-14">

          <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
            Why Property Doctor
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
            Why Choose Property Doctor?
          </h2>

          <p className="text-gray-500 mt-4 leading-7">
            We make buying and selling properties simple,
            secure and transparent from start to finish.
          </p>

        </div>

        {/* FEATURES */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((item, index) => {

            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group bg-white border border-gray-100 rounded-2xl p-7 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >

                {/* ICON */}

                <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white transition-all duration-300">

                  <Icon size={32} />

                </div>

                {/* TITLE */}

                <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">
                  {item.title}
                </h3>

                {/* DESCRIPTION */}

                <p className="text-gray-600 leading-7">
                  {item.description}
                </p>

                {/* ARROW */}

                <div className="flex items-center gap-2 text-blue-700 font-semibold mt-6">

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

export default WhyChooseUs;