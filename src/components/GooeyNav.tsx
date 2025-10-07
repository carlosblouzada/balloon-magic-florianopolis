import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
const GooeyNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isMobile, setIsMobile] = useState(false);
  const sections = [{
    id: "hero",
    label: "Início"
  }, {
    id: "about",
    label: "Nossa História"
  }, {
    id: "gallery",
    label: "Galeria"
  }, {
    id: "catalogs",
    label: "Catálogos"
  }, {
    id: "products",
    label: "Produtos"
  }, {
    id: "testimonials",
    label: "Depoimentos"
  }, {
    id: "location",
    label: "Localização"
  }, {
    id: "cta",
    label: "Contato"
  }];
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, {
      threshold: 0.3
    });
    sections.forEach(({
      id
    }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
      setIsOpen(false);
    }
  };
  if (isMobile) {
    return <>
        <motion.button className="fixed top-6 right-6 z-[1001] w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-luxury" onClick={() => setIsOpen(!isOpen)} whileHover={{
        scale: 1.05
      }} whileTap={{
        scale: 0.95
      }} aria-label="Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>

        <AnimatePresence>
          {isOpen && <>
              {/* Overlay */}
              <motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} exit={{
            opacity: 0
          }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999]" onClick={() => setIsOpen(false)} />
              
                    {/* Menu: dropdown from top */}
                    <motion.nav initial={{
                  y: "-100%",
                  opacity: 0
                }} animate={{
                  y: 0,
                  opacity: 1
                }} exit={{
                  y: "-100%",
                  opacity: 0
                }} transition={{
                  type: "spring",
                  damping: 30,
                  stiffness: 300
                }} className="fixed top-0 left-0 right-0 bg-gradient-to-b from-gray-900 via-black to-gray-900 border-b border-primary/30 z-[1000] flex flex-col items-center px-4 py-6 shadow-2xl">
                      <div className="w-full max-w-xl space-y-3">
                        {sections.map((section, index) => <motion.button key={section.id} onClick={() => scrollToSection(section.id)} initial={{
                      opacity: 0,
                      y: -8
                    }} animate={{
                      opacity: 1,
                      y: 0
                    }} transition={{
                      delay: index * 0.04
                    }} className={`block w-full text-left px-6 py-3 rounded-xl text-base font-body font-medium transition-all ${activeSection === section.id ? "bg-primary text-primary-foreground shadow-glow" : "bg-muted/10 text-foreground hover:bg-muted/20 hover:text-primary"}`} whileHover={{
                      scale: 1.02
                    }} whileTap={{
                      scale: 0.98
                    }}>
                            {section.label}
                          </motion.button>)}
                      </div>
                    </motion.nav>
            </>}
        </AnimatePresence>
      </>;
  }
  return <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[1000] glass-panel rounded-full shadow-luxury max-w-[90vw] overflow-x-auto py-[7px] px-[17px] mx-0 my-0">
      <ul className="flex items-center gap-2 whitespace-nowrap">
        {sections.map(section => <motion.li key={section.id}>
            <motion.button onClick={() => scrollToSection(section.id)} className={`px-4 py-2 rounded-full text-sm font-semibold font-body transition-all ${activeSection === section.id ? "bg-primary text-primary-foreground shadow-glow" : "bg-muted/20 text-foreground hover:bg-muted/40 hover:text-primary"}`} whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }}>
              {section.label}
            </motion.button>
          </motion.li>)}
      </ul>
    </nav>;
};
export default GooeyNav;