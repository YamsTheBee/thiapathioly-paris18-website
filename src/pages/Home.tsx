import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Heritage from "@/components/Heritage";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ImageTransition from "@/components/ImageTransition";
import MenuSignature from "@/components/MenuSignature";
import Gallery from "@/components/Gallery";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Heritage />
        <ImageTransition />
        <MenuSignature />
        <Gallery />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}

export default Home;