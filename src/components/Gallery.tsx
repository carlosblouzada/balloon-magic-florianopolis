import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Instagram, ExternalLink } from "lucide-react";
import guirlandaCoelho from "@/assets/gallery/guirlanda-coelho.jpg";
import guirlandaLaco from "@/assets/gallery/guirlanda-laco.jpg";
import arvorePapaiNoel from "@/assets/gallery/arvore-papai-noel.jpg";
import arvoreXadrez from "@/assets/gallery/arvore-xadrez.jpg";
import arvoreDisney from "@/assets/gallery/arvore-disney.jpg";
import arvoreVermelha from "@/assets/gallery/arvore-vermelha.jpg";
import arvoreMickeyClose from "@/assets/gallery/arvore-mickey-close.jpg";

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const galleryImages = [
    { id: 1, image: guirlandaCoelho, caption: "Guirlanda Natalina com Candy Canes" },
    { id: 2, image: guirlandaLaco, caption: "Guirlanda Elegante com Laço" },
    { id: 3, image: arvorePapaiNoel, caption: "Árvore de Natal Luxo com Papai Noel" },
    { id: 4, image: arvoreXadrez, caption: "Árvore Black & White Xadrez" },
    { id: 5, image: arvoreDisney, caption: "Árvore Disney Mickey & Minnie" },
    { id: 6, image: arvoreVermelha, caption: "Árvore Tradicional Vermelha" },
    { id: 7, image: arvoreMickeyClose, caption: "Decoração Disney Personalizada" },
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
              className="group relative aspect-square overflow-hidden rounded-xl shadow-lg cursor-pointer"
              whileHover={{ scale: 1.03 }}
              onClick={handleInstagram}
            >
              {/* Imagem real */}
              <img 
                src={image.image} 
                alt={image.caption}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              
              {/* Overlay gradiente */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
              
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-body text-sm md:text-base font-medium mb-2">{image.caption}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-primary bg-primary/10 text-white hover:bg-primary hover:text-primary-foreground backdrop-blur-sm"
                >
                  <Instagram className="mr-2 h-4 w-4" />
                  Ver no Instagram
                </Button>
              </div>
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
