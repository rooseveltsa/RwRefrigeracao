import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Refrigerator, Wrench, Snowflake, Wind, HardHat } from "lucide-react";

const services = [
  {
    icon: <Refrigerator className="h-8 w-8 text-blue-600" />,
    title: "Conserto de Geladeiras",
    description: "Reparos em todas as marcas e modelos, garantindo o funcionamento ideal.",
  },
  {
    icon: <Snowflake className="h-8 w-8 text-blue-600" />,
    title: "Conserto de Freezers",
    description: "Soluções rápidas para problemas de congelamento e refrigeração.",
  },
  {
    icon: <Wind className="h-8 w-8 text-blue-600" />,
    title: "Conserto de Bebedouros",
    description: "Manutenção e reparo para garantir água sempre fresca e pura.",
  },
  {
    icon: <Wrench className="h-8 w-8 text-blue-600" />,
    title: "Manutenção Preventiva",
    description: "Evite problemas futuros com nossa revisão completa e especializada.",
  },
  {
    icon: <HardHat className="h-8 w-8 text-blue-600" />,
    title: "Instalação de Equipamentos",
    description: "Instalamos seu novo equipamento com segurança e profissionalismo.",
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Nossos Serviços</h2>
          <p className="text-gray-600 mt-2">Atendemos em toda Brasília com qualidade e compromisso.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto bg-blue-100 rounded-full p-4 w-fit mb-4">
                  {service.icon}
                </div>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};