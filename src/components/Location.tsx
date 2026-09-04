import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Location = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleWhatsApp = () => {
    window.open('https://wa.me/5548988548811?text=Olá!%20Gostaria%20de%20mais%20informações', '_blank');
  };

  const handlePhone = () => {
    window.location.href = 'tel:+554830286420';
  };

  const handleMaps = () => {
    window.open('https://maps.google.com/?q=Rua+Profa.+Emília+Boos+Schmidt,+173,+Bom+Abrigo,+Florianópolis', '_blank');
  };

  return (
    <section ref={ref} className="py-20 md:py-32 bg-gradient-to-b from-black to-black relative overflow-hidden">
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
            Visite nossa <span className="text-primary">loja</span>
          </h2>
          <p className="text-xl text-muted-foreground font-body max-w-2xl mx-auto">
            Estamos em Florianópolis, no bairro Bom Abrigo, há quase 30 anos
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Info Cards */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-panel p-8 rounded-2xl group hover:border-primary/50 transition-all duration-300 cursor-pointer"
              onClick={handleMaps}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold mb-2">Endereço</h3>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    R. Profa. Emília Boos Schmidt, 173<br />
                    Bom Abrigo, Florianópolis - SC<br />
                    CEP 88085-270
                  </p>
                  <p className="text-primary text-sm mt-2 font-medium">
                    Clique para abrir no Google Maps →
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass-panel p-8 rounded-2xl group hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-display font-semibold mb-3">Contatos</h3>
                  <div className="space-y-2">
                    <button 
                      onClick={handlePhone}
                      className="block text-muted-foreground font-body hover:text-primary transition-colors"
                    >
                      📞 (48) 3028-6420
                    </button>
                    <button 
                      onClick={handleWhatsApp}
                      className="block text-muted-foreground font-body hover:text-primary transition-colors"
                    >
                      💬 (48) 98854-8811
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="glass-panel p-8 rounded-2xl group hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold mb-2">Horário de Atendimento</h3>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    Segunda a Sexta: 9h às 18h<br />
                    Sábado: 9h às 13h
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-xl shadow-luxury hover:shadow-glow transition-all duration-300"
                onClick={handleWhatsApp}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Fale Conosco pelo WhatsApp
              </Button>
            </motion.div>
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="glass-panel p-2 rounded-2xl overflow-hidden h-full min-h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3535.9024776928387!2d-48.55196492378485!3d-27.595973776232783!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x952738c3f1c1f0a5%3A0x3e8e8f8e8e8e8e8e!2sR.%20Desembargador%20Pedro%20Silva%2C%202107%20-%20Coqueiros%2C%20Florian%C3%B3polis%20-%20SC!5e0!3m2!1spt-BR!2sbr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '1rem' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
