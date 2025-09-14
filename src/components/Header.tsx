import { Snowflake, Phone } from "lucide-react";

export const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Snowflake className="h-8 w-8 text-blue-600" />
            <h1 className="ml-2 text-xl font-bold text-gray-800">
              RW Refrigeração
            </h1>
          </div>
          <a
            href="https://wa.me/5561985061247"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-blue-600 hover:text-blue-800 font-semibold"
          >
            <Phone className="h-5 w-5 mr-2" />
            <span className="hidden sm:inline">(61) 98506-1247</span>
          </a>
        </div>
      </div>
    </header>
  );
};