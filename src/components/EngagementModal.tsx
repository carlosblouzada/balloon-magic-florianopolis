import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const EngagementModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    if (hasShown) return;

    let triggered = false;

    // Timer de 40 segundos
    const timer = setTimeout(() => {
      if (!triggered) {
        setIsOpen(true);
        setHasShown(true);
        triggered = true;
      }
    }, 40000);

    // Listener de scroll (70%)
    const handleScroll = () => {
      if (triggered) return;
      
      const scrolled = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = (scrolled / totalHeight) * 100;

      if (scrollPercentage >= 70) {
        setIsOpen(true);
        setHasShown(true);
        triggered = true;
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasShown]);

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5548988548811?text=Olá!%20Gostaria%20de%20mais%20informações', '_blank');
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-md border-0 bg-transparent p-0 shadow-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative"
        >
          {/* Partículas douradas de fundo */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-primary rounded-full opacity-60"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          {/* Card principal */}
          <div className="relative bg-black/90 backdrop-blur-xl border border-primary/20 rounded-2xl p-6 md:p-8 shadow-[0_0_40px_rgba(255,215,0,0.3)]">
            {/* Botão fechar */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Fechar"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Conteúdo */}
            <div className="space-y-5 text-center pt-2">
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl font-display font-bold text-white leading-tight pr-6"
              >
                🎄 Leve a magia do Natal para o seu evento!
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-white/90 text-sm md:text-base leading-relaxed space-y-2"
              >
                <p>Ei! Vi que você está curtindo nossas decorações ✨</p>
                <p>Quer transformar seu evento com a nossa equipe?</p>
                <p className="font-semibold">Clique no botão de WhatsApp abaixo e fale com a gente!</p>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWhatsAppClick}
                className="relative bg-primary text-black font-bold py-4 px-8 rounded-lg shadow-[0_0_20px_rgba(255,215,0,0.5)] hover:shadow-[0_0_30px_rgba(255,215,0,0.7)] transition-all duration-300"
              >
                <motion.span
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-block"
                >
                  📱 Chamar no WhatsApp
                </motion.span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

export default EngagementModal;
