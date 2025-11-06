import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { Download, X } from "lucide-react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const leadSchema = z.object({
  name: z.string().trim().min(2, "Nome deve ter pelo menos 2 caracteres").max(100),
  email: z.string().trim().email("Email inválido").max(255),
  phone: z.string().trim().min(10, "Telefone inválido (min 10 dígitos)").max(20),
});

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  catalogTitle: string;
  onSubmit: () => void;
}

const LeadCaptureModal = ({ isOpen, onClose, catalogTitle, onSubmit }: LeadCaptureModalProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validar dados
      const validatedData = leadSchema.parse({ name, email, phone });

      // Armazenar lead localmente
      const lead = {
        ...validatedData,
        catalog: catalogTitle,
        timestamp: new Date().toISOString(),
      };

      // Salvar no localStorage
      const leads = JSON.parse(localStorage.getItem("catalog-leads") || "[]");
      leads.push(lead);
      localStorage.setItem("catalog-leads", JSON.stringify(leads));

      console.log("Lead capturado:", lead);

      // Enviar dados do lead via WhatsApp para a empresa
      const companyWhatsApp = "5548988548811"; // Número da Fábrica de Balões
      const message = `*🎈 Novo Lead - Download de Catálogo*\n\n` +
        `📚 *Catálogo:* ${catalogTitle}\n\n` +
        `👤 *Nome:* ${validatedData.name}\n` +
        `📧 *Email:* ${validatedData.email}\n` +
        `📱 *Telefone:* ${validatedData.phone}\n\n` +
        `_Lead capturado em ${new Date().toLocaleString('pt-BR')}_`;
      
      const whatsappUrl = `https://wa.me/${companyWhatsApp}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');

      toast({
        title: "✅ Contato registrado!",
        description: "Seus dados foram enviados. Preparando download do catálogo...",
      });

      // Limpar form e fechar
      setTimeout(() => {
        setName("");
        setEmail("");
        setPhone("");
        onClose();
        onSubmit();
      }, 1000);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "❌ Erro na validação",
          description: error.errors[0].message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "❌ Erro",
          description: "Ocorreu um erro. Tente novamente.",
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[90vw] sm:max-w-md border-0 bg-transparent p-0 shadow-none [&>button]:hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative mx-2 sm:mx-0"
        >
          {/* Partículas douradas de fundo */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl">
            {[...Array(10)].map((_, i) => (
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
            <div className="space-y-4 sm:space-y-5 pt-2">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center"
              >
                <h2 className="text-lg sm:text-xl md:text-2xl font-display font-bold text-white leading-tight mb-2">
                  📥 Baixar Catálogo: {catalogTitle}
                </h2>
                <p className="text-white/80 text-xs sm:text-sm">
                  Deixe seu contato para receber novidades e promoções exclusivas!
                </p>
              </motion.div>

              <motion.form
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-white text-sm">
                    Nome completo *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    required
                    maxLength={100}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white text-sm">
                    E-mail *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    required
                    maxLength={255}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-white text-sm">
                    Telefone/WhatsApp *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(48) 98854-8811"
                    required
                    maxLength={20}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-primary"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-black font-bold py-4 rounded-lg shadow-[0_0_20px_rgba(255,215,0,0.5)] hover:shadow-[0_0_30px_rgba(255,215,0,0.7)] transition-all duration-300"
                >
                  {isSubmitting ? (
                    "Processando..."
                  ) : (
                    <>
                      <Download className="mr-2 h-5 w-5" />
                      Baixar Catálogo
                    </>
                  )}
                </Button>

                <p className="text-white/60 text-xs text-center">
                  Seus dados estão seguros e não serão compartilhados.
                </p>
              </motion.form>
            </div>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

export default LeadCaptureModal;