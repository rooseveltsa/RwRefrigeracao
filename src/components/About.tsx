import { CheckCircle } from "lucide-react";

const benefits = [
  "Anos de experiência no mercado",
  "Peças de alta qualidade e durabilidade",
  "Serviço rápido e eficiente em Brasília",
  "Atendimento personalizado e transparente",
  "Compromisso com a sua satisfação",
];

export const About = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1579693900623-3625b0a0f64f?q=80&w=1887&auto=format&fit=crop" 
              alt="Técnico consertando um equipamento de refrigeração" 
              className="rounded-lg shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Por que escolher a RW Refrigeração?</h2>
            <p className="text-gray-600 mb-6">
              Imagine seus equipamentos funcionando perfeitamente de novo, sem stress e sem surpresas na conta! Nossa equipe está pronta para resolver seu problema com a máxima qualidade.
            </p>
            <ul className="space-y-3">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};