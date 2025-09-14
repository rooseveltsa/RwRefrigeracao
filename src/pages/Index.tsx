import { NavBar } from "@/components/ui/tubelight-navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { Home, Wrench, Info, Phone } from "lucide-react";

const Index = () => {
  const navItems = [
    { name: "Início", url: "#hero", icon: Home },
    { name: "Serviços", url: "#services", icon: Wrench },
    { name: "Sobre", url: "#about", icon: Info },
    { name: "Contato", url: "#contact", icon: Phone },
  ];

  return (
    <div className="bg-white">
      <NavBar items={navItems} />
      <main>
        <Hero />
        <Services />
        <About />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;