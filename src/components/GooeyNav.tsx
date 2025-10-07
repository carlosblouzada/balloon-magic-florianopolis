import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const GooeyNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isMobile, setIsMobile] = useState(false);

  const sections = [
    { id: "hero", label: "Início" },
    { id: "about", label: "Nossa História" },
    { id: "gallery", label: "Galeria" },
    { id: "catalogs", label: "Catálogos" },
    { id: "products", label: "Produtos" },
    { id: "testimonials", label: "Depoimentos" },
    { id: "location", label: "Localização" },
    { id: "cta", label: "Contato" },
  ];

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsOpen(false);
    }
  };

  if (isMobile) {
    return (
      <>
        <motion.button
          className="fixed top-6 right-6 z-[1001] w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-glow"
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed top-0 right-0 bottom-0 w-64 bg-black/95 backdrop-blur-xl border-l border-primary/20 z-[1000] flex flex-col justify-center px-8"
            >
              <svg className="absolute" width="0" height="0">
                <defs>
                  <filter id="gooey-mobile">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
                    <feColorMatrix
                      in="blur"
                      mode="matrix"
                      values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
                      result="gooey"
                    />
                  </filter>
                </defs>
              </svg>

              <div className="space-y-6" style={{ filter: "url(#gooey-mobile)" }}>
                {sections.map((section) => (
                  <motion.button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`block w-full text-left px-6 py-3 rounded-full text-lg font-display transition-all ${
                      activeSection === section.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {section.label}
                  </motion.button>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <nav className="fixed top-8 right-8 z-[1000] glass-panel rounded-full px-6 py-4">
      <svg className="absolute" width="0" height="0">
        <defs>
          <filter id="gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="gooey"
            />
          </filter>
        </defs>
      </svg>

      <ul className="flex items-center gap-2" style={{ filter: "url(#gooey)" }}>
        {sections.map((section) => (
          <motion.li key={section.id}>
            <motion.button
              onClick={() => scrollToSection(section.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeSection === section.id
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {section.label}
            </motion.button>
          </motion.li>
        ))}
      </ul>
    </nav>
  );
};

export default GooeyNav;
