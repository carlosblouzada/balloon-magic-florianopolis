import Hero from "@/components/Hero";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Products from "@/components/Products";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <About />
      <Gallery />
      <Products />
      <Testimonials />
      <FinalCTA />
      <WhatsAppFloat />
    </main>
  );
};

export default Index;
