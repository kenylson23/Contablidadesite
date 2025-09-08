import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, TrendingUp, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const navItems = [
    { label: "Início", href: "inicio" },
    { label: "Serviços", href: "servicos" },
    { label: "Sobre", href: "sobre" },
    { label: "Depoimentos", href: "depoimentos" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "nav-blur-effect shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-secondary">
              Ganhos e Perdas
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-secondary hover:text-primary transition-colors font-medium"
                data-testid={`nav-${item.href}`}
              >
                {item.label}
              </button>
            ))}
            <a 
              href="https://wa.me/244949639932" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-secondary font-semibold bg-muted/10 px-4 py-2 rounded-lg hover:bg-muted/20 transition-colors"
              data-testid="nav-whatsapp-link"
            >
              <Phone className="h-4 w-4 text-primary animate-pulse" />
              <span className="text-sm">+244 949 639 932</span>
            </a>
            <Button
              onClick={() => scrollToSection("contato")}
              className="primary-gradient hover:primary-hover-gradient text-primary-foreground px-6 py-2 font-semibold transition-all transform hover:scale-105 hover:shadow-lg"
              data-testid="nav-contact"
            >
              Contactar
            </Button>
          </div>

          {/* Medium Screen Navigation */}
          <div className="hidden md:flex lg:hidden items-center space-x-4">
            <a 
              href="https://wa.me/244949639932" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-secondary font-semibold bg-muted/10 px-3 py-2 rounded-lg hover:bg-muted/20 transition-colors"
              data-testid="nav-mobile-whatsapp-link"
            >
              <Phone className="h-4 w-4 text-primary" />
              <span className="text-sm">+244 949 639 932</span>
            </a>
            <Button
              onClick={() => scrollToSection("contato")}
              className="primary-gradient hover:primary-hover-gradient text-primary-foreground px-4 py-2 font-semibold transition-all"
              data-testid="nav-contact"
            >
              Contactar
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-secondary hover:text-primary"
                  data-testid="mobile-menu-trigger"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-6 mt-8">
                  {navItems.map((item) => (
                    <button
                      key={item.href}
                      onClick={() => scrollToSection(item.href)}
                      className="text-left text-lg font-medium text-secondary hover:text-primary transition-colors"
                      data-testid={`mobile-nav-${item.href}`}
                    >
                      {item.label}
                    </button>
                  ))}
                  <Button
                    onClick={() => scrollToSection("contato")}
                    className="primary-gradient hover:primary-hover-gradient text-primary-foreground font-semibold"
                    data-testid="mobile-nav-contact"
                  >
                    Contactar
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
