import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const EngagementModal = () => {
  const [isScrollModalOpen, setIsScrollModalOpen] = useState(false);
  const [isTimeModalOpen, setIsTimeModalOpen] = useState(false);
  const [hasShownScrollModal, setHasShownScrollModal] = useState(false);
  const [hasShownTimeModal, setHasShownTimeModal] = useState(false);
  const [hasShownAnyModal, setHasShownAnyModal] = useState(false);

  // Modal de 70% de scroll
  useEffect(() => {
    if (hasShownScrollModal || hasShownAnyModal) return;

    const handleScroll = () => {
      const scrolled = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = (scrolled / totalHeight) * 100;

      if (scrollPercentage >= 70 && !hasShownScrollModal && !hasShownAnyModal) {
        setIsScrollModalOpen(true);
        setHasShownScrollModal(true);
        setHasShownAnyModal(true);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [hasShownScrollModal, hasShownAnyModal]);

  // Modal de 20 segundos
  useEffect(() => {
    if (hasShownTimeModal || hasShownAnyModal) return;

    const timer = setTimeout(() => {
      if (!hasShownAnyModal) {
        setIsTimeModalOpen(true);
        setHasShownTimeModal(true);
        setHasShownAnyModal(true);
      }
    }, 20000);

    return () => {
      clearTimeout(timer);
    };
  }, [hasShownTimeModal, hasShownAnyModal]);

  const handleWhatsAppClick = (modalType: "scroll" | "time") => {
    window.open("https://wa.me/5548988548811?text=Olá!%20Gostaria%20de%20mais%20informações", "_blank");
    if (modalType === "scroll") {
      setIsScrollModalOpen(false);
    } else {
      setIsTimeModalOpen(false);
    }
  };

  const getModalContent = (modalType: "scroll" | "time") => {
    if (modalType === "scroll") {
      return {
        title: "🎈 Gostou das nossas decorações?",
        message: (
          <>
            <p>Você já viu várias ideias incríveis aqui! ✨</p>
            <p>Que tal trazer essa magia para o seu próximo evento?</p>
            <p className="font-semibold">Fale com a gente pelo WhatsApp agora mesmo!</p>
          </>
        )
      };
    } else {
      return {
        title: "🎄 Leve a magia do Natal para o seu evento!",
        message: (
          <>
            <p>Ei! Vi que você está curtindo nossas decorações ✨</p>
            <p>Quer transformar seu evento com a nossa equipe?</p>
            <p className="font-semibold">Clique no botão de WhatsApp abaixo e fale com a gente!</p>
          </>
        )
      };
    }
  };

  const renderModal = (isOpen: boolean, onClose: () => void, modalType: "scroll" | "time") => {
    const content = getModalContent(modalType);
    
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-[90vw] sm:max-w-md border-0 bg-transparent p-0 shadow-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative mx-2 sm:mx-0"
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
            <div className="relative bg-black/90 backdrop-blur-xl border border-primary/20 rounded-2xl p-5 sm:p-6 md:p-8 shadow-[0_0_40px_rgba(255,215,0,0.3)]">
              {/* Botão fechar */}
              <button
                onClick={onClose}
                className="absolute -top-2 -right-2 z-10 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-primary hover:bg-primary/80 text-black transition-all shadow-lg hover:scale-110"
                aria-label="Fechar"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5 font-bold" />
              </button>

              {/* Conteúdo */}
              <div className="space-y-4 sm:space-y-5 text-center pt-2">
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-lg sm:text-xl md:text-2xl font-display font-bold text-white leading-tight px-2"
                >
                  {content.title}
                </motion.h2>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-white/90 text-xs sm:text-sm md:text-base leading-relaxed space-y-1.5 sm:space-y-2"
                >
                  {content.message}
                </motion.div>

                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleWhatsAppClick(modalType)}
                  className="relative bg-primary text-black font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-lg shadow-[0_0_20px_rgba(255,215,0,0.5)] hover:shadow-[0_0_30px_rgba(255,215,0,0.7)] transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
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

  return (
    <>
      {renderModal(isScrollModalOpen, () => setIsScrollModalOpen(false), "scroll")}
      {renderModal(isTimeModalOpen, () => setIsTimeModalOpen(false), "time")}
    </>
  );
};

export default EngagementModal;
