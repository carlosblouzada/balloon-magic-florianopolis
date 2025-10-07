import { ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ScrollStackSectionProps {
  children: ReactNode;
  index: number;
  id: string;
}

const ScrollStackSection = ({ children, index, id }: ScrollStackSectionProps) => {
  const { scrollYProgress } = useScroll();
  
  // Calculate transforms based on scroll position
  const scale = useTransform(
    scrollYProgress,
    [index * 0.15, (index + 1) * 0.15],
    [0.95, 1]
  );
  
  const opacity = useTransform(
    scrollYProgress,
    [index * 0.15 - 0.05, index * 0.15],
    [0, 1]
  );

  const y = useTransform(
    scrollYProgress,
    [index * 0.15, (index + 1) * 0.15],
    [100, 0]
  );

  return (
    <motion.section
      id={id}
      style={{
        scale,
        opacity,
        y,
        position: index === 0 ? "relative" : "sticky",
        top: index === 0 ? "auto" : `${index * 20}px`,
        zIndex: 60 - index * 10,
      }}
      className="will-change-transform"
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
  
  return (
    <div className="relative">
      {children.map((child, index) => (
        <ScrollStackSection key={index} index={index} id={sectionIds[index]}>
          {child}
        </ScrollStackSection>
      ))}
    </div>
  );
};

export default ScrollStack;
