import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export const CTA = () => {
  return (
    <section id="contact" className="bg-blue-600 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Não espere seu prejuízo aumentar!</h2>
        <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
          Entre em contato agora mesmo pelo WhatsApp. Agende uma visita técnica e tenha a tranquilidade de contar com quem realmente entende do assunto.
        </p>
        <Button asChild size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
          <a href="https://wa.me/5561985061247?text=Olá! Preciso de um conserto para meu equipamento de refrigeração." target="_blank" rel="noopener noreferrer">
            <MessageCircle className="mr-2 h-5 w-5" />
            Agendar Visita Técnica
          </a>
        </Button>
      </div>
    </section>
  );
};