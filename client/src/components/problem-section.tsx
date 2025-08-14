import { useIntersectionObserver, useParallax } from "@/hooks/use-parallax";
import { useState, useEffect } from "react";

export default function ProblemSection() {
  const [ref, isVisible] = useIntersectionObserver(0.3);
  const scrollY = useParallax();
  const [triggerGlitch, setTriggerGlitch] = useState(false);

  useEffect(() => {
    if (isVisible && !triggerGlitch) {
      setTimeout(() => {
        setTriggerGlitch(true);
        setTimeout(() => setTriggerGlitch(false), 1000);
      }, 500);
    }
  }, [isVisible, triggerGlitch]);

  return (
    <section 
      ref={ref} 
      className="py-20 relative overflow-hidden" 
      id="problem" 
      data-testid="section-problem"
      style={{ transform: `translateY(${scrollY * 0.1}px)` }}
    >
      <div className="container mx-auto px-6 text-center">
        <h2 
          className={`text-4xl md:text-6xl font-black mb-16 text-shadow-none transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          } ${triggerGlitch ? "animate-glitch text-electric-blue" : "text-white"}`}
          data-testid="heading-problem"
        >
          The Problem
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div 
            className={`glass-morphism rounded-2xl p-8 hover:glass-blue transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "200ms" }}
            data-testid="stat-time-wasted"
          >
            <div className="text-5xl font-black text-electric-blue mb-4">40%</div>
            <h3 className="text-xl font-bold mb-2">Time Wasted</h3>
            <p className="text-gray-300">Employee time lost in inefficient hiring processes</p>
          </div>
          
          <div 
            className={`glass-morphism rounded-2xl p-8 hover:glass-blue transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "400ms" }}
            data-testid="stat-overpaying"
          >
            <div className="text-5xl font-black text-electric-blue mb-4">67%</div>
            <h3 className="text-xl font-bold mb-2">Overpaying</h3>
            <p className="text-gray-300">Companies spend too much on recruitment agencies</p>
          </div>
          
          <div 
            className={`glass-morphism rounded-2xl p-8 hover:glass-blue transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "600ms" }}
            data-testid="stat-months"
          >
            <div className="text-5xl font-black text-electric-blue mb-4">3+</div>
            <h3 className="text-xl font-bold mb-2">Months</h3>
            <p className="text-gray-300">Average time for interns to land their first job</p>
          </div>
        </div>
      </div>
    </section>
  );
}
