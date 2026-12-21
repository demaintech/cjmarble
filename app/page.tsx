import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Work from "@/components/Work";
import WhyChooseUs from "@/components/WhyChooseUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main id="top">
        <Hero />
        <About />
        <Services />
        <Work />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
