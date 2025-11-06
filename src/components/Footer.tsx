import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-background border-t border-border py-8"
    >
      <div className="container mx-auto px-4 text-center">
        <p className="text-muted-foreground text-sm">
          💻 Desenvolvimento{" "}
          <a 
            href="https://www.louzadatech.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 transition-colors font-medium"
          >
            Louzada Tech
          </a>
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;
