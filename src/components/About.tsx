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
    window.open('https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20conversar%20sobre%20decoração', '_blank');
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

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative group">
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
            className="space-y-6"
          >
            <div className="glass-panel p-6 rounded-xl">
              <h3 className="text-2xl font-display font-semibold mb-4 text-foreground">
                Luis Carlos
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed font-body mb-6">
                Com formação em Nutrição e uma paixão incontrolável por criar momentos mágicos, 
                transformei minha vida ao unir arte e celebração. A Fábrica de Balões nasceu do 
                desejo de trazer alegria e sofisticação para cada evento.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed font-body">
                Cada decoração é pensada nos mínimos detalhes, trazendo o encanto que seu 
                momento especial merece. Do conceito à execução, minha missão é transformar 
                seus sonhos em realidade.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass-panel p-4 rounded-xl text-center hover:border-primary/50 transition-all duration-300">
                <GraduationCap className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-sm font-body text-muted-foreground">Formado em Nutrição</p>
              </div>
              <div className="glass-panel p-4 rounded-xl text-center hover:border-primary/50 transition-all duration-300">
                <Award className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-sm font-body text-muted-foreground">MBA em Eventos de Luxo</p>
              </div>
              <div className="glass-panel p-4 rounded-xl text-center hover:border-primary/50 transition-all duration-300">
                <Sparkles className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-sm font-body text-muted-foreground">Universidade Disney</p>
              </div>
              <div className="glass-panel p-4 rounded-xl text-center hover:border-primary/50 transition-all duration-300">
                <Sparkles className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-sm font-body text-muted-foreground">Designer Floral</p>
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
