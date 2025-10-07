import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, Sparkles, Flower2, Building2, Trees } from "lucide-react";
import InfiniteCarousel from "@/components/InfiniteCarousel";

const Products = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const products = [
    {
      icon: Sparkles,
      title: "Balões Personalizados",
      description: "Esculturas artísticas e arranjos personalizados para qualquer ocasião especial",
    },
    {
      icon: Flower2,
      title: "Arranjos Florais",
      description: "Composições florais sofisticadas que complementam perfeitamente sua decoração",
    },
    {
      icon: Building2,
      title: "Decoração Corporativa",
      description: "Soluções elegantes para eventos empresariais, inaugurações e celebrações",
    },
    {
      icon: Trees,
      title: "Locações de Cenários",
      description: "Árvores de Natal, cenários completos e estruturas decorativas para locação",
    },
  ];

  const handleWhatsApp = (productTitle: string) => {
    const message = encodeURIComponent(`Olá! Gostaria de saber mais sobre: ${productTitle}`);
    window.open(`https://wa.me/5548988548811?text=${message}`, '_blank');
  };

  return (
    <section ref={ref} className="py-20 md:py-32 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
            Muito além dos <span className="text-primary">balões</span>
          </h2>
          <p className="text-xl text-muted-foreground font-body max-w-2xl mx-auto">
            Soluções completas para transformar seu evento em uma experiência inesquecível
          </p>
        </motion.div>

        <InfiniteCarousel />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel p-8 rounded-2xl group hover:border-primary/50 transition-all duration-300"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-display font-semibold mb-3">
                    {product.title}
                  </h3>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <Button 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-xl shadow-luxury group-hover:shadow-glow transition-all duration-300"
                  onClick={() => handleWhatsApp(product.title)}
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Peça pelo WhatsApp
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
