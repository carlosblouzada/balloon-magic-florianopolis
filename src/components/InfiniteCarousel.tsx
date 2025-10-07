import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Flower2, Building2, Trees, Heart, Gift, Star, Cake } from "lucide-react";

const InfiniteCarousel = () => {
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const categories = [
    { icon: Trees, name: "Natal", color: "text-green-400" },
    { icon: Heart, name: "Dia das Mães", color: "text-pink-400" },
    { icon: Sparkles, name: "Namorados", color: "text-red-400" },
    { icon: Cake, name: "Festa Junina", color: "text-yellow-300" },
    { icon: Sparkles, name: "Balões Personalizados", color: "text-primary" },
    { icon: Flower2, name: "Arranjos Florais", color: "text-pink-300" },
    { icon: Building2, name: "Corporativo", color: "text-blue-400" },
    { icon: Gift, name: "Presentes Especiais", color: "text-purple-400" },
  ];

  // Duplicate items for seamless loop
  const items = [...categories, ...categories, ...categories];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || isPaused) return;

    let animationId: number;
    let scrollPosition = 0;
    const speed = 1; // pixels per frame

    const animate = () => {
      scrollPosition += speed;
      
      // Reset position seamlessly when halfway through
      if (scrollPosition >= scrollContainer.scrollWidth / 3) {
        scrollPosition = 0;
      }
      
      scrollContainer.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  return (
    <div className="w-full overflow-hidden py-8 bg-gradient-to-r from-transparent via-primary/5 to-transparent">
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={`${item.name}-${index}`}
              className="flex-shrink-0 w-40 h-40 glass-panel rounded-2xl flex flex-col items-center justify-center gap-4 cursor-pointer"
              whileHover={{ scale: 1.1, boxShadow: "0 10px 40px rgba(255, 215, 0, 0.3)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Icon className={`w-12 h-12 ${item.color}`} />
              <span className="text-sm font-semibold text-foreground">{item.name}</span>
            </motion.div>
          );
        })}
      </div>
      
      <p className="text-center text-sm text-muted-foreground mt-6 font-body">
        Passe o mouse para pausar • Arraste para explorar
      </p>
    </div>
  );
};

export default InfiniteCarousel;
