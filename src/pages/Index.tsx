import Hero from "@/components/Hero";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Catalogs from "@/components/Catalogs";
import Products from "@/components/Products";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import FinalCTA from "@/components/FinalCTA";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import GooeyNav from "@/components/GooeyNav";
import ScrollStack from "@/components/ScrollStack";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <GooeyNav />
      <ScrollStack>
        <Hero />
        <About />
        <Gallery />
        <Catalogs />
        <Products />
        <Testimonials />
        <Location />
        <FinalCTA />
      </ScrollStack>
      <WhatsAppFloat />
    </main>
  );
};

export default Index;
