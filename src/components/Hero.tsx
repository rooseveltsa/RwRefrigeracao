import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export const Hero = () => {
  return (
    <section id="hero" className="relative bg-cover bg-center text-white py-20 md:py-32" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1602091532209-25a2a0a0a15d?q=80&w=2070&auto=format&fit=crop')" }}>
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
          Seu equipamento de refrigeração parou?
        </h2>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
          Não deixe que isso atrapalhe seu dia ou seu negócio! Na RW Refrigeração, resolvemos seu problema com agilidade e eficiência.
        </p>
        <Button asChild size="lg" className="bg-green-500 hover:bg-green-600 text-white">
          <a href="https://wa.me/5561985061247?text=Olá! Preciso de um conserto para meu equipamento de refrigeração." target="_blank" rel="noopener noreferrer">
            <MessageCircle className="mr-2 h-5 w-5" />
            Chamar no WhatsApp
          </a>
        </Button>
      </div>
    </section>
  );
};