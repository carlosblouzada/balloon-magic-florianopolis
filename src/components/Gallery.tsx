import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Instagram, ExternalLink } from "lucide-react";

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Placeholder images - will be replaced with actual Christmas tree photos
  const galleryImages = [
    { id: 1, caption: "Árvore de Natal Luxo Gold" },
    { id: 2, caption: "Decoração Natalina Corporativa" },
    { id: 3, caption: "Árvore Clássica com Balões" },
    { id: 4, caption: "Cenário Natal Completo" },
    { id: 5, caption: "Árvore Minimalista Elegante" },
    { id: 6, caption: "Decoração Natalina Premium" },
  ];

  const handleInstagram = () => {
    window.open('https://instagram.com/fabricadebaloes', '_blank');
  };

  return (
    <section ref={ref} className="py-20 md:py-32 bg-black relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-4xl bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
            Encante-se com nossas <span className="text-primary">Árvores de Natal</span>
          </h2>
          <p className="text-xl text-muted-foreground font-body max-w-2xl mx-auto">
            Criações únicas que transformam ambientes e criam memórias inesquecíveis
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-square overflow-hidden rounded-xl glass-panel cursor-pointer"
            >
              {/* Placeholder gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black" />
              
              {/* Image placeholder with icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-4xl">🎄</span>
                  </div>
                  <p className="text-foreground font-body">{image.caption}</p>
                </div>
              </div>
              
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  onClick={handleInstagram}
                >
                  <Instagram className="mr-2 h-4 w-4" />
                  Ver no Instagram
                </Button>
              </div>

              {/* Hover scale effect */}
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <Button 
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg rounded-xl shadow-luxury hover:shadow-glow transition-all duration-300"
            onClick={handleInstagram}
          >
            <ExternalLink className="mr-2 h-5 w-5" />
            Ver mais no Instagram
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
