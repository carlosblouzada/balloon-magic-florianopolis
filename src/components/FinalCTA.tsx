import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, Instagram, Sparkles } from "lucide-react";

const FinalCTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleWhatsApp = () => {
    window.open('https://wa.me/5548999999999?text=Olá!%20Quero%20levar%20a%20magia%20do%20Natal%20para%20meu%20evento!', '_blank');
  };

  const handleInstagram = () => {
    window.open('https://instagram.com/fabricadebaloes', '_blank');
  };

  return (
    <section ref={ref} className="relative py-32 md:py-40 overflow-hidden">
      {/* Dramatic background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
      
      {/* Glowing effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/40 rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: -20,
              scale: Math.random() * 0.8 + 0.3
            }}
            animate={{
              y: window.innerHeight + 20,
              opacity: [0, 1, 1, 0]
            }}
            transition={{
              duration: Math.random() * 8 + 8,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <Sparkles className="w-16 h-16 text-primary mx-auto mb-6 animate-pulse" />
          </motion.div>

          <motion.h2 
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-8 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Leve a magia do <span className="text-primary">Natal</span>
            <br />
            para o seu evento
          </motion.h2>

          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground mb-12 font-body max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Transforme momentos comuns em celebrações extraordinárias.
            <br />
            <span className="text-primary font-semibold">Entre em contato agora mesmo!</span>
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-12 py-8 text-xl rounded-2xl shadow-luxury hover:shadow-glow transition-all duration-300 animate-pulse-glow"
              onClick={handleWhatsApp}
            >
              <MessageCircle className="mr-3 h-6 w-6" />
              Chamar no WhatsApp
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold px-12 py-8 text-xl rounded-2xl transition-all duration-300"
              onClick={handleInstagram}
            >
              <Instagram className="mr-3 h-6 w-6" />
              Ver Instagram
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1 }}
            className="mt-12 text-muted-foreground font-body"
          >
            📍 Atendemos Grande Florianópolis • Coqueiros
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
