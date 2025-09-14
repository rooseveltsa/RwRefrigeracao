import { Snowflake } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center justify-center md:justify-start mb-2">
              <Snowflake className="h-6 w-6 text-blue-400" />
              <h3 className="ml-2 text-lg font-bold">RW Refrigeração</h3>
            </div>
            <p className="text-gray-400">Especialistas em conserto e manutenção.</p>
            <p className="text-gray-400">Atendimento em Brasília.</p>
          </div>
          <div>
            <p className="text-gray-400">
              &copy; {currentYear} RW Refrigeração. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};