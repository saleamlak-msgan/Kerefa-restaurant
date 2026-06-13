import Hero from "../sections/Hero";
import About from "../sections/About";
import FeaturedDishes from "../sections/FeaturedDishes";
import Ambiance from "../sections/Ambiance";
import Footer from "../sections/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <FeaturedDishes />
      <Ambiance />
      <Footer />
    </main>
  );
}
