import { useIntersectionObserver, useParallax } from "@/hooks/use-parallax";

export default function BenefitsSection() {
  const [ref, isVisible] = useIntersectionObserver(0.2);
  const scrollY = useParallax();

  return (
    <section 
      ref={ref}
      className="py-20 relative" 
      id="benefits" 
      data-testid="section-benefits"
      style={{ transform: `translateY(${scrollY * 0.06}px)` }}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className={`text-4xl md:text-6xl font-black mb-8 text-shadow-none transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            data-testid="heading-benefits"
          >
            Почему ProxiD?
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div 
            className={`glass-morphism rounded-2xl p-8 text-center hover:glass-blue transition-all hover:-translate-y-2 duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "200ms" }}
            data-testid="benefit-speed"
          >
            <div className="bg-electric-blue text-black p-4 rounded-xl inline-block mb-6 no-shadow">
              <span className="text-3xl">⚡</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Скорость</h3>
            <div className="text-4xl font-black text-electric-blue mb-2">60%</div>
            <p className="text-gray-300">Быстрее традиционных методов найма</p>
          </div>
          
          <div 
            className={`glass-morphism rounded-2xl p-8 text-center hover:glass-blue transition-all hover:-translate-y-2 duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "400ms" }}
            data-testid="benefit-savings"
          >
            <div className="bg-electric-blue text-black p-4 rounded-xl inline-block mb-6 no-shadow">
              <span className="text-3xl">💰</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Экономия</h3>
            <div className="text-4xl font-black text-electric-blue mb-2">$20K+</div>
            <p className="text-gray-300">Средняя годовая экономия на компанию</p>
          </div>
          
          <div 
            className={`glass-morphism rounded-2xl p-8 text-center hover:glass-blue transition-all hover:-translate-y-2 duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "600ms" }}
            data-testid="benefit-cost"
          >
            <div className="bg-electric-blue text-black p-4 rounded-xl inline-block mb-6 no-shadow">
              <span className="text-3xl">📊</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Стоимость</h3>
            <div className="text-4xl font-black text-electric-blue mb-2">60%</div>
            <p className="text-gray-300">Дешевле традиционных рекрутинговых агентств</p>
          </div>
        </div>
      </div>
    </section>
  );
}
