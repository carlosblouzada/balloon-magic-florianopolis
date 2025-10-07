import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ScrollStackSectionProps {
  children: ReactNode;
  index: number;
  total: number;
  id: string;
}

const ScrollStackSection = ({ children, index, total, id }: ScrollStackSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  // Calculate transforms based on section index
  const sectionProgress = index / total;
  const nextSectionProgress = (index + 1) / total;
  
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.9, 1, 1]
  );
  
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 1]
  );

  const y = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [100, 0, -50]
  );

  return (
    <motion.section
      ref={ref}
      id={id}
      style={{
        scale,
        opacity,
        y,
        position: index === 0 ? "relative" : "sticky",
        top: index === 0 ? "auto" : `${Math.min(index * 20, 100)}px`,
        zIndex: 60 - index,
      }}
      className="will-change-transform min-h-screen"
    >
      <div className="bg-background rounded-t-3xl overflow-hidden shadow-2xl">
        {children}
      </div>
    </motion.section>
  );
};

interface ScrollStackProps {
  children: ReactNode[];
}

const ScrollStack = ({ children }: ScrollStackProps) => {
  const sectionIds = ["hero", "about", "gallery", "catalogs", "products", "testimonials", "location", "cta"];
  const total = children.length;
  
  return (
    <div className="relative">
      {children.map((child, index) => (
        <ScrollStackSection 
          key={index} 
          index={index} 
          total={total}
          id={sectionIds[index]}
        >
          {child}
        </ScrollStackSection>
      ))}
    </div>
  );
};

export default ScrollStack;
