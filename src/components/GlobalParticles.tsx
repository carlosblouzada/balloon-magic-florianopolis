import { motion } from "framer-motion";
import React from "react";
import { createPortal } from "react-dom";

type GlobalParticlesProps = {
  count?: number;
  colorClass?: string;
};

const GlobalParticles: React.FC<GlobalParticlesProps> = ({ count = 30, colorClass = 'bg-primary/50' }) => {
  // Create an array with stable keys
  const items = React.useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);

  // Render into body to avoid clipping by parent stacking contexts
  if (typeof document === 'undefined') return null;

  const container = (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden mix-blend-screen">
      {items.map((i) => (
        <motion.div
          key={i}
          className={`absolute w-2 h-2 ${colorClass} rounded-full`}
          initial={{
            x: Math.random() * window.innerWidth,
            y: -20,
            scale: Math.random() * 0.7 + 0.3,
            opacity: 0
          }}
          animate={{
            y: window.innerHeight + 20,
            x: Math.random() * window.innerWidth,
            rotate: 360,
            opacity: [0, 1, 1, 0]
          }}
          transition={{
            duration: Math.random() * 12 + 8,
            repeat: Infinity,
            delay: Math.random() * 6,
            ease: 'linear'
          }}
        />
      ))}
    </div>
  );

  return createPortal(container, document.body);
};

export default GlobalParticles;
