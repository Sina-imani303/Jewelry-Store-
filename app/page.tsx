import Navbar from "@/component/layout/Navbar/Navbar";
import Hero from "@/component/hero/Hero/Hero";
import ShowCase from "@/component/sections/ShowCase/ShowCase";
import Collection from "@/component/sections/Collection/Collection";
import Craft from "@/component/sections/Craft/Craft";
import Product from "@/component/sections/Product/Product";
import Gallery from "@/component/sections/Gallery/Gallery";
import NewLetter from "@/component/sections/NewLetter/NewLetter";
import Footer from "@/component/layout/Footer/Footer";
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ShowCase />
        <Collection />
        <Craft />
        <Product />
        <Gallery />
        <NewLetter />
      </main>

      <Footer />
    </>
  );
}
