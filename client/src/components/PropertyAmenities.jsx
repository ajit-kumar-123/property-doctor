import {
  Car,
  ShieldCheck,
  Trees,
  Dumbbell,
  Waves,
  Building2,
  Camera,
  Zap,
  Droplets,
  School,
  Hospital,
  Route,
  ParkingCircle,
  Home,
} from "lucide-react";

function PropertyAmenities({ property }) {
  const iconMap = {
    Parking: <Car size={30} />,
    Garden: <Trees size={30} />,
    Gym: <Dumbbell size={30} />,
    "Swimming Pool": <Waves size={30} />,
    "Private Pool": <Waves size={30} />,
    CCTV: <Camera size={30} />,
    "24x7 Security": <ShieldCheck size={30} />,
    Security: <ShieldCheck size={30} />,
    "Club House": <Building2 size={30} />,
    Lift: <Building2 size={30} />,
    "Power Backup": <Zap size={30} />,
    Terrace: <Home size={30} />,
    "Road Facing": <Route size={30} />,
    Electricity: <Zap size={30} />,
    "Water Supply": <Droplets size={30} />,
    "Park Nearby": <Trees size={30} />,
    "School Nearby": <School size={30} />,
    "Hospital Nearby": <Hospital size={30} />,
    Reception: <Building2 size={30} />,
    "Conference Hall": <Building2 size={30} />,
  };

  return (
    <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-10">

      {/* Heading */}

      <div className="mb-8">
        <p className="text-blue-600 font-semibold uppercase tracking-wide text-sm">
          Property Features
        </p>

        <h2 className="text-3xl font-bold text-gray-900 mt-1">
          Property Amenities
        </h2>

        <p className="text-gray-500 mt-2">
          Everything you need for a comfortable and convenient property.
        </p>
      </div>

      {/* Amenities */}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">

        {property.amenities.map((item, index) => (

          <div
            key={index}
            className="group border border-gray-200 rounded-xl p-5 md:p-6 text-center hover:bg-blue-700 hover:text-white hover:border-blue-700 hover:-translate-y-1 transition-all duration-300"
          >

            {/* Icon */}

            <div className="flex justify-center mb-4 text-blue-600 group-hover:text-white transition">
              {iconMap[item] || <Building2 size={30} />}
            </div>

            {/* Name */}

            <h3 className="font-semibold text-gray-800 group-hover:text-white transition">
              {item}
            </h3>

          </div>

        ))}

      </div>

    </section>
  );
}

export default PropertyAmenities;