import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, MessageCircle, Heart, Sparkles, PartyPopper, TreePine, Circle, Flower2, Award, Package } from "lucide-react";
import LeadCaptureModal from "@/components/LeadCaptureModal";

const Catalogs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [selectedCatalog, setSelectedCatalog] = useState<{ title: string; pdfPath: string } | null>(null);

  const catalogs = [
    {
      icon: Flower2,
      title: "Dia das Mães",
      description: "Boxes especiais e arranjos encantadores para celebrar o amor de mãe",
      pdfPath: "/catalogos/catalogo-dia-das-maes.pdf",
      color: "from-pink-500/20 to-red-500/20",
      iconColor: "text-pink-400",
    },
    {
      icon: Heart,
      title: "Dia dos Namorados",
      description: "Presentes românticos e decorações apaixonantes para seu amor",
      pdfPath: "/catalogos/catalogo-namorados.pdf",
      color: "from-red-500/20 to-pink-500/20",
      iconColor: "text-red-400",
    },
    {
      icon: PartyPopper,
      title: "Festa Junina",
      description: "Totems, esculturas e decorações temáticas para arrasar no arraiá",
      pdfPath: "/catalogos/catalogo-festa-junina.pdf",
      color: "from-yellow-500/20 to-orange-500/20",
      iconColor: "text-yellow-400",
    },
    {
      icon: Circle,
      title: "Arcos",
      description: "Arcos decorativos em balões para entradas e espaços especiais",
      pdfPath: "/catalogos/catalogo-arcos.pdf",
      color: "from-blue-500/20 to-purple-500/20",
      iconColor: "text-blue-400",
    },
    {
      icon: Flower2,
      title: "Guirlandas e Murais",
      description: "Guirlandas orgânicas e murais personalizados para decorar ambientes",
      pdfPath: "/catalogos/catalogo-guirlandas-murais.pdf",
      color: "from-purple-500/20 to-pink-500/20",
      iconColor: "text-purple-400",
    },
    {
      icon: Award,
      title: "Totens",
      description: "Totens e esculturas de balões para eventos e celebrações",
      pdfPath: "/catalogos/catalogo-totens.pdf",
      color: "from-cyan-500/20 to-blue-500/20",
      iconColor: "text-cyan-400",
    },
    {
      icon: TreePine,
      title: "Natal",
      description: "Árvores decoradas e cenários natalinos para encantar seu evento",
      pdfPath: "/catalogos/catalogo-natal.pdf",
      color: "from-green-500/20 to-red-500/20",
      iconColor: "text-green-400",
    },
    {
      icon: Package,
      title: "Mais catálogos em breve",
      description: "Novos catálogos e coleções especiais estão a caminho",
      pdfPath: null,
      color: "from-gray-500/20 to-gray-400/20",
      iconColor: "text-gray-400",
    },
  ];

  const handleWhatsApp = (catalogTitle: string) => {
    const message = encodeURIComponent(`Olá! Gostaria de ver produtos de: ${catalogTitle}`);
    window.open(`https://wa.me/5548988548811?text=${message}`, '_blank');
  };

  const handleDownloadClick = (catalogTitle: string, pdfPath: string) => {
    setSelectedCatalog({ title: catalogTitle, pdfPath });
    setIsLeadModalOpen(true);
  };

  const handleLeadSubmit = () => {
    if (selectedCatalog) {
      window.open(selectedCatalog.pdfPath, '_blank');
    }
  };

  return (
    <section ref={ref} className="py-20 md:py-32 bg-gradient-to-b from-black to-black relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
            Nossos <span className="text-primary">Catálogos</span>
          </h2>
          <p className="text-xl text-muted-foreground font-body max-w-2xl mx-auto">
            Baixe nossos catálogos e inspire-se com nossas criações para cada data especial
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {catalogs.map((catalog, index) => {
            const Icon = catalog.icon;
            return (
              <motion.div
                key={catalog.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel p-6 rounded-2xl group hover:border-primary/50 transition-all duration-300 flex flex-col"
              >
                <div className={`w-full h-32 rounded-xl bg-gradient-to-br ${catalog.color} flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300`}>
                  <Icon className={`w-16 h-16 ${catalog.iconColor}`} />
                </div>
                
                <h3 className="text-xl font-display font-semibold mb-2">
                  {catalog.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6 flex-grow">
                  {catalog.description}
                </p>

                <div className="space-y-2">
                  {catalog.pdfPath ? (
                    <>
                      <Button 
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-5 rounded-xl shadow-luxury"
                        onClick={() => handleDownloadClick(catalog.title, catalog.pdfPath)}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Baixar Catálogo
                      </Button>
                      <Button 
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-5 rounded-xl shadow-luxury"
                        onClick={() => handleWhatsApp(catalog.title)}
                      >
                        <MessageCircle className="mr-2 h-4 w-4" />
                        Peça pelo WhatsApp
                      </Button>
                    </>
                  ) : (
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-5 rounded-xl shadow-luxury"
                      onClick={() => handleWhatsApp(catalog.title)}
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Peça pelo WhatsApp
                    </Button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {selectedCatalog && (
        <LeadCaptureModal
          isOpen={isLeadModalOpen}
          onClose={() => setIsLeadModalOpen(false)}
          catalogTitle={selectedCatalog.title}
          onSubmit={handleLeadSubmit}
        />
      )}
    </section>
  );
};

export default Catalogs;
