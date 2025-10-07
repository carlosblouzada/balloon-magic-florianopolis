import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, Award, GraduationCap, Sparkles } from "lucide-react";
import ownerPhoto from "@/assets/owner-photo.png";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleWhatsApp = () => {
    window.open('https://wa.me/5548988548811?text=Olá!%20Gostaria%20de%20conversar%20sobre%20decoração', '_blank');
  };

  return (
    <section ref={ref} className="py-20 md:py-32 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
            Nossa <span className="text-primary">História</span>
          </h2>
          <p className="text-xl text-muted-foreground font-body">
            A magia por trás de cada balão
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8 lg:gap-12 items-start max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2"
          >
            <div className="relative group sticky top-8">
              <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
              <img 
                src={ownerPhoto} 
                alt="Luis Carlos - Fundador Fábrica de Balões"
                className="relative rounded-2xl shadow-card w-full transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6 md:col-span-3"
          >
            <div className="glass-panel p-5 lg:p-6 rounded-xl">
              <h3 className="text-xl lg:text-2xl font-display font-semibold mb-3 text-foreground">
                Luis Carlos
              </h3>
              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed font-body mb-3">
                A Fábrica de Balões com quase 30 anos de mercado na Grande Florianópolis sediada no charmoso bairro de Coqueiros, está sendo gerida há 2 anos pelo Luis Carlos Lima da Silva que tem trazido novidades ao mercado através da magia dos balões e arte, onde presentes, decoração de eventos familiares e corporativos desde intimistas até grandes eventos e o lindo e belo natal com locações de belíssimas árvores decoradas.
              </p>
              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed font-body mb-3">
                Formado em Nutrição e com MBA em Eventos de Luxo, ele sempre teve o dom de enxergar a beleza nos detalhes. Sua formação na Universidade Disney, em Orlando, ampliou sua visão sobre encantamento, excelência e a arte de criar memórias. Designer floral e especialista em decoração, Luís já foi proprietário de uma das maiores casas de festas infantis de Porto Alegre — experiência que lhe deu bagagem e sensibilidade para compreender o que realmente emociona as pessoas.
              </p>
              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed font-body">
                A Fábrica de Balões nasceu desse propósito: unir criatividade, elegância e técnica para oferecer decorações que surpreendem e encantam. Hoje, a empresa é referência em decoração com balões, flores e cenários personalizados, assinando eventos de todos os estilos — de celebrações intimistas a produções de luxo. Cada projeto é único e feito com dedicação, cuidado e arte. Aqui, cada balão carrega a missão de celebrar com estilo e emoção.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:gap-4">
              <div className="glass-panel p-3 lg:p-4 rounded-xl text-center hover:border-primary/50 transition-all duration-300">
                <GraduationCap className="w-6 h-6 lg:w-8 lg:h-8 text-primary mx-auto mb-1 lg:mb-2" />
                <p className="text-xs lg:text-sm font-body text-muted-foreground">Formado em Nutrição</p>
              </div>
              <div className="glass-panel p-3 lg:p-4 rounded-xl text-center hover:border-primary/50 transition-all duration-300">
                <Award className="w-6 h-6 lg:w-8 lg:h-8 text-primary mx-auto mb-1 lg:mb-2" />
                <p className="text-xs lg:text-sm font-body text-muted-foreground">MBA em Eventos de Luxo</p>
              </div>
              <div className="glass-panel p-3 lg:p-4 rounded-xl text-center hover:border-primary/50 transition-all duration-300">
                <Sparkles className="w-6 h-6 lg:w-8 lg:h-8 text-primary mx-auto mb-1 lg:mb-2" />
                <p className="text-xs lg:text-sm font-body text-muted-foreground">Universidade Disney</p>
              </div>
              <div className="glass-panel p-3 lg:p-4 rounded-xl text-center hover:border-primary/50 transition-all duration-300">
                <Sparkles className="w-6 h-6 lg:w-8 lg:h-8 text-primary mx-auto mb-1 lg:mb-2" />
                <p className="text-xs lg:text-sm font-body text-muted-foreground">Designer Floral</p>
              </div>
            </div>

            <Button 
              size="lg"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg rounded-xl shadow-luxury hover:shadow-glow transition-all duration-300"
              onClick={handleWhatsApp}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Chamar no WhatsApp
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
