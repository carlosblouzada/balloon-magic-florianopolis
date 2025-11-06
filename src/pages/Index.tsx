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
import EngagementModal from "@/components/EngagementModal";
import Footer from "@/components/Footer";

const Index = () => {
  return (
  <main className="min-h-screen">
      <GooeyNav />
      <section id="hero"><Hero /></section>
      <section id="about"><About /></section>
      <section id="gallery"><Gallery /></section>
      <section id="catalogs"><Catalogs /></section>
      <section id="products"><Products /></section>
      <section id="testimonials"><Testimonials /></section>
      <section id="location"><Location /></section>
      <section id="cta"><FinalCTA /></section>
      <Footer />
      <WhatsAppFloat />
      <EngagementModal />
    </main>
  );
};

export default Index;
