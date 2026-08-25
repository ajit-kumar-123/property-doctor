import { useParams } from "react-router-dom";
import properties from "../data/properties";

import Navbar from "../components/Navbar";
import PropertyGallery from "../components/PropertyGallery";
import PropertyInfo from "../components/PropertyInfo";
import PropertyActions from "../components/PropertyActions";
import PropertyAmenities from "../components/PropertyAmenities";
import PropertyVideo from "../components/PropertyVideo";
import PropertyMap from "../components/PropertyMap";
import InquiryForm from "../components/InquiryForm";
import SimilarProperties from "../components/SimilarProperties";

function PropertyDetails() {
  const { id } = useParams();

  const property = properties.find(
    (item) => item.id === Number(id)
  );

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-4xl font-bold">
          Property Not Found
        </h1>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main className="bg-gray-100 min-h-screen py-10">
        <div className="max-w-7xl mx-auto px-5">

          {/* Property Gallery */}
          <PropertyGallery property={property} />

          {/* Property Information */}
          <PropertyInfo property={property} />

          {/* Save | Share | Print | Brochure */}
          <PropertyActions />

          {/* Amenities */}
          <PropertyAmenities property={property} />

          {/* Video */}
          <PropertyVideo property={property} />

          {/* Google Map */}
          <PropertyMap property={property} />

          {/* Inquiry Form */}
          <InquiryForm />

          {/* Similar Properties */}
          <SimilarProperties />

        </div>
      </main>
    </>
  );
}

export default PropertyDetails;