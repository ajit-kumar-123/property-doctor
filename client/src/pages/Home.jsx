import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBox from "../components/SearchBox";
import FeaturedProperties from "../components/FeaturedProperties";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SearchBox />
      <FeaturedProperties />
      <Services />
      <WhyChooseUs />
    </>
  );
}

export default Home;