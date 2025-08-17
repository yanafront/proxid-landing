import { useState } from "react";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";

export default function Navigation() {
  const [activeLink, setActiveLink] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollToSection = useSmoothScroll();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setActiveLink(sectionId);
    scrollToSection(sectionId);
    setIsMobileMenuOpen(false);
    
    // Reset active link after animation
    setTimeout(() => setActiveLink(""), 1500);
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass-morphism">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div 
          className="text-2xl font-black wow-gradient cursor-pointer hover:scale-105 transition-transform bg-clip-text text-transparent" 
          data-testid="logo"
          onClick={() => scrollToSection("hero")}
        >
          ProxiD
        </div>
        
        <div className="hidden md:flex space-x-8">
          <a 
            href="#problem" 
            onClick={(e) => handleNavClick(e, "problem")}
            className={`relative text-white hover:text-electric-orange transition-all duration-300 group ${
              activeLink === "problem" ? "text-electric-orange" : ""
            }`}
            data-testid="link-problem"
          >
            Проблема
            <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-electric-orange to-electric-purple transition-all duration-500 group-hover:w-full ${
              activeLink === "problem" ? "w-full animate-pulse" : ""
            }`}></span>
          </a>
          <a 
            href="#features" 
            onClick={(e) => handleNavClick(e, "features")}
            className={`relative text-white hover:text-electric-purple transition-all duration-300 group ${
              activeLink === "features" ? "text-electric-purple" : ""
            }`}
            data-testid="link-features"
          >
            Возможности
            <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-electric-purple to-neon-green transition-all duration-500 group-hover:w-full ${
              activeLink === "features" ? "w-full animate-pulse" : ""
            }`}></span>
          </a>
          <a 
            href="#benefits" 
            onClick={(e) => handleNavClick(e, "benefits")}
            className={`relative text-white hover:text-neon-green transition-all duration-300 group ${
              activeLink === "benefits" ? "text-neon-green" : ""
            }`}
            data-testid="link-benefits"
          >
            Преимущества
            <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-neon-green to-electric-blue transition-all duration-500 group-hover:w-full ${
              activeLink === "benefits" ? "w-full animate-pulse" : ""
            }`}></span>
          </a>
          <a 
            href="#pricing" 
            onClick={(e) => handleNavClick(e, "pricing")}
            className={`relative text-white hover:text-electric-blue transition-all duration-300 group ${
              activeLink === "pricing" ? "text-electric-blue" : ""
            }`}
            data-testid="link-pricing"
          >
            Цены
            <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-electric-blue to-electric-orange transition-all duration-500 group-hover:w-full ${
              activeLink === "pricing" ? "w-full animate-pulse" : ""
            }`}></span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white hover:text-electric-blue transition-colors p-2"
            data-testid="mobile-menu-button"
          >
            <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-current transition-all duration-300 mt-1 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></div>
            <div className={`w-6 h-0.5 bg-current transition-all duration-300 mt-1 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
          </button>
        </div>
        
        <button 
          className="hidden md:block bg-electric-blue text-black px-6 py-2 rounded-lg font-bold hover:bg-deep-blue hover:scale-105 transition-all duration-300 no-shadow"
          data-testid="button-signin"
        >
          Войти
        </button>

        {/* Mobile Menu */}
        <div className={`absolute top-full left-0 w-full glass-morphism md:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}>
          <div className="container mx-auto px-6 py-4 space-y-4">
            <a 
              href="#problem" 
              onClick={(e) => handleNavClick(e, "problem")}
              className="block text-white hover:text-electric-orange transition-colors py-2"
              data-testid="mobile-link-problem"
            >
              Проблема
            </a>
            <a 
              href="#features" 
              onClick={(e) => handleNavClick(e, "features")}
              className="block text-white hover:text-electric-purple transition-colors py-2"
              data-testid="mobile-link-features"
            >
              Возможности
            </a>
            <a 
              href="#benefits" 
              onClick={(e) => handleNavClick(e, "benefits")}
              className="block text-white hover:text-neon-green transition-colors py-2"
              data-testid="mobile-link-benefits"
            >
              Преимущества
            </a>
            <a 
              href="#pricing" 
              onClick={(e) => handleNavClick(e, "pricing")}
              className="block text-white hover:text-electric-blue transition-colors py-2"
              data-testid="mobile-link-pricing"
            >
              Цены
            </a>
            <button 
              className="w-full bg-gradient-to-r from-electric-blue to-electric-purple text-black px-6 py-3 rounded-lg font-bold hover:scale-105 hover:shadow-lg hover:shadow-electric-blue/50 transition-all duration-300 no-shadow"
              data-testid="mobile-button-signin"
            >
              Войти
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
