import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, Instagram } from "lucide-react";
import logo from "@/assets/logo-fabrica.png";
import { TextAnimation } from "./TextAnimation";
import { ScrollFloat } from "./ScrollFloat";

const Hero = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/5548988548811?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20as%20decorações', '_blank');
  };

  const handleInstagram = () => {
    window.open('https://instagram.com/fabricadebaloes', '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black to-black" />
      
      {/* Animated particles/snow effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/30 rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: -20,
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{
              y: window.innerHeight + 20,
              x: Math.random() * window.innerWidth,
              rotate: 360,
              opacity: [0, 1, 1, 0]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <ScrollFloat yOffset={50}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img 
              src={logo} 
              alt="Fábrica de Balões" 
              className="w-48 md:w-64 mx-auto mb-8 animate-float"
            />
          </motion.div>
        </ScrollFloat>

        <motion.div
          className="max-w-4xl mx-auto p-8 md:p-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <TextAnimation 
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 text-foreground"
            delay={0.4}
          >
            Transformamos sonhos em cenários encantadores
          </TextAnimation>

          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground mb-8 font-body"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Organização e decoração de eventos, artigos para presente e locação de árvores de Natal
            <br />
            <span className="text-primary font-medium">Florianópolis • Bom Abrigo</span>
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg rounded-xl shadow-luxury hover:shadow-glow transition-all duration-300"
              onClick={handleWhatsApp}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Fale pelo WhatsApp
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-8 py-6 text-lg rounded-xl transition-all duration-300"
              onClick={handleInstagram}
            >
              <Instagram className="mr-2 h-5 w-5" />
              Veja no Instagram
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-primary text-sm font-body"
        >
          ↓ Descubra mais
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
