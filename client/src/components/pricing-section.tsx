import { useIntersectionObserver, useParallax } from "@/hooks/use-parallax";

export default function PricingSection() {
  const [ref, isVisible] = useIntersectionObserver(0.2);
  const scrollY = useParallax();

  return (
    <section 
      ref={ref}
      className="py-20 relative" 
      id="pricing" 
      data-testid="section-pricing"
      style={{ transform: `translateY(${scrollY * 0.04}px)` }}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className={`text-4xl md:text-6xl font-black mb-8 text-shadow-none transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            data-testid="heading-pricing"
          >
            Choose Your Plan
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div 
            className={`pricing-card glass-morphism rounded-2xl p-8 text-center transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "200ms" }}
            data-testid="plan-starter"
          >
            <div className="mb-6">
              <span className="text-6xl">🚀</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Starter</h3>
            <div className="text-4xl font-black text-electric-orange mb-2">Free</div>
            <p className="text-gray-300 mb-6">Perfect for testing the waters</p>
            <ul className="text-left space-y-2 mb-8">
              <li className="flex items-center">
                <span className="text-electric-orange mr-2">✓</span>5 job posts
              </li>
              <li className="flex items-center">
                <span className="text-electric-orange mr-2">✓</span>Basic matching
              </li>
              <li className="flex items-center">
                <span className="text-electric-orange mr-2">✓</span>Community access
              </li>
            </ul>
            <button 
              className="w-full bg-gradient-to-r from-electric-orange to-electric-purple text-black py-3 rounded-xl font-bold hover:scale-105 hover:shadow-lg hover:shadow-electric-orange/50 transition-all duration-300 no-shadow"
              data-testid="button-get-started"
            >
              Get Started
            </button>
          </div>
          
          <div 
            className={`pricing-card glass-morphism rounded-2xl p-8 text-center transition-all duration-700 border-2 border-electric-blue ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "400ms" }}
            data-testid="plan-basic"
          >
            <div className="mb-6">
              <span className="text-6xl">⚡</span>
            </div>
            <div className="bg-gradient-to-r from-electric-purple to-neon-green text-black px-3 py-1 rounded-full text-sm font-bold mb-4 inline-block no-shadow">
              Most Popular
            </div>
            <h3 className="text-2xl font-bold mb-4">Basic</h3>
            <div className="text-4xl font-black text-electric-purple mb-2">
              $15<span className="text-lg text-gray-400">/month</span>
            </div>
            <p className="text-gray-300 mb-6">For growing startups</p>
            <ul className="text-left space-y-2 mb-8">
              <li className="flex items-center">
                <span className="text-electric-purple mr-2">✓</span>50 job posts
              </li>
              <li className="flex items-center">
                <span className="text-electric-purple mr-2">✓</span>AI matching
              </li>
              <li className="flex items-center">
                <span className="text-electric-purple mr-2">✓</span>Video resumes
              </li>
              <li className="flex items-center">
                <span className="text-electric-purple mr-2">✓</span>Analytics dashboard
              </li>
            </ul>
            <button 
              className="w-full bg-gradient-to-r from-electric-purple to-neon-green text-black py-3 rounded-xl font-bold hover:scale-105 hover:shadow-lg hover:shadow-electric-purple/50 transition-all duration-300 no-shadow"
              data-testid="button-choose-basic"
            >
              Choose Basic
            </button>
          </div>
          
          <div 
            className={`pricing-card glass-morphism rounded-2xl p-8 text-center transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
            }`}
            style={{ transitionDelay: "600ms" }}
            data-testid="plan-pro"
          >
            <div className="mb-6">
              <span className="text-6xl">🏆</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Pro</h3>
            <div className="text-4xl font-black text-neon-green mb-2">
              $199<span className="text-lg text-gray-400">/month</span>
            </div>
            <p className="text-gray-300 mb-6">For established companies</p>
            <ul className="text-left space-y-2 mb-8">
              <li className="flex items-center">
                <span className="text-neon-green mr-2">✓</span>Unlimited posts
              </li>
              <li className="flex items-center">
                <span className="text-neon-green mr-2">✓</span>Advanced AI matching
              </li>
              <li className="flex items-center">
                <span className="text-neon-green mr-2">✓</span>Talent exchange
              </li>
              <li className="flex items-center">
                <span className="text-neon-green mr-2">✓</span>Priority support
              </li>
              <li className="flex items-center">
                <span className="text-neon-green mr-2">✓</span>Custom integrations
              </li>
            </ul>
            <button 
              className="w-full bg-gradient-to-r from-neon-green to-electric-blue text-black py-3 rounded-xl font-bold hover:scale-105 hover:shadow-lg hover:shadow-neon-green/50 transition-all duration-300 no-shadow"
              data-testid="button-go-pro"
            >
              Go Pro
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
