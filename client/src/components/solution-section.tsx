import { useIntersectionObserver, useParallax } from "@/hooks/use-parallax";

export default function SolutionSection() {
  const [ref, isVisible] = useIntersectionObserver(0.2);
  const scrollY = useParallax();

  return (
    <section 
      ref={ref}
      className="py-20 relative" 
      id="features" 
      data-testid="section-solution"
      style={{ transform: `translateY(${scrollY * 0.05}px)` }}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className={`text-4xl md:text-6xl font-black mb-6 text-shadow-none transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            data-testid="heading-solution"
          >
            Work finds you.<br />
            <span className="text-electric-blue">Not the other way around.</span>
          </h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div 
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450" 
              alt="Tech recruitment process" 
              className="w-full rounded-2xl"
              data-testid="img-recruitment"
            />
          </div>
          
          <div 
            className={`space-y-8 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
            }`}
            style={{ transitionDelay: "500ms" }}
          >
            <div className="flex items-start space-x-4" data-testid="feature-ai-matching">
              <div className="bg-electric-blue text-black p-3 rounded-xl no-shadow">
                <span className="text-2xl">🎯</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">AI-matching — 89% accuracy</h3>
                <p className="text-gray-300">Our smart algorithm connects the right talent with the right opportunities</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4" data-testid="feature-video-resumes">
              <div className="bg-electric-blue text-black p-3 rounded-xl no-shadow">
                <span className="text-2xl">🎥</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Video resumes — save time</h3>
                <p className="text-gray-300">Skip the back-and-forth emails. See candidates in action instantly</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4" data-testid="feature-talent-exchange">
              <div className="bg-electric-blue text-black p-3 rounded-xl no-shadow">
                <span className="text-2xl">🔄</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Talent exchange between companies</h3>
                <p className="text-gray-300">Share resources, build partnerships, grow together</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4" data-testid="feature-analytics">
              <div className="bg-electric-blue text-black p-3 rounded-xl no-shadow">
                <span className="text-2xl">📊</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Real-time analytics & reporting</h3>
                <p className="text-gray-300">Track your hiring success with detailed insights</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
