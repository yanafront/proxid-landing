import { useState, useEffect } from "react";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";

const sections = [
  { id: "hero", label: "Главная", color: "electric-blue" },
  { id: "problem", label: "Проблема", color: "electric-orange" },
  { id: "features", label: "Решение", color: "electric-purple" },
  { id: "benefits", label: "Преимущества", color: "neon-green" },
  { id: "pricing", label: "Цены", color: "electric-blue" }
];

export default function ScrollIndicator() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollToSection = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);

      // Determine active section
      const sectionElements = sections.map(section => ({
        ...section,
        element: document.getElementById(section.id)
      }));

      const currentSection = sectionElements.find((section, index) => {
        if (!section.element) return false;
        const rect = section.element.getBoundingClientRect();
        const nextSection = sectionElements[index + 1];
        
        if (nextSection?.element) {
          const nextRect = nextSection.element.getBoundingClientRect();
          return rect.top <= 100 && nextRect.top > 100;
        }
        
        return rect.top <= 100;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
      {/* Progress Bar */}
      <div className="absolute -left-8 w-1 h-32 bg-white/10 rounded-full">
        <div 
          className="w-full rounded-full transition-all duration-300 bg-gradient-to-b from-electric-blue via-electric-purple to-electric-orange"
          style={{ height: `${scrollProgress}%` }}
        />
      </div>

      {/* Section Indicators */}
      <div className="space-y-4">
        {sections.map((section, index) => {
          const colorClass = `bg-${section.color}`;
          const borderColorClass = `border-${section.color}`;
          const hoverBorderClass = `hover:border-${section.color}`;
          
          return (
            <div key={section.id} className="relative group">
              <button
                onClick={() => scrollToSection(section.id)}
                className={`w-3 h-3 rounded-full border-2 transition-all duration-300 hover:scale-125 ${
                  activeSection === section.id
                    ? `${colorClass} ${borderColorClass} scale-125 shadow-lg shadow-${section.color}/50`
                    : `bg-transparent border-white/40 ${hoverBorderClass}`
                }`}
                data-testid={`scroll-indicator-${section.id}`}
              />
              
              {/* Tooltip */}
              <div className={`absolute right-6 top-1/2 transform -translate-y-1/2 px-3 py-1 ${colorClass} text-black text-sm font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-lg ${
                activeSection === section.id ? "opacity-100" : ""
              }`}>
                {section.label}
                <div className={`absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 ${colorClass} rotate-45`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Magnetic Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full bg-gradient-radial from-electric-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </div>
  );
}