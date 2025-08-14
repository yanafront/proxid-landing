export default function PricingSection() {
  return (
    <section className="py-20" id="pricing" data-testid="section-pricing">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-8 text-shadow-none" data-testid="heading-pricing">
            Choose Your Plan
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="pricing-card glass-morphism rounded-2xl p-8 text-center transition-all duration-300" data-testid="plan-starter">
            <div className="mb-6">
              <span className="text-6xl">🚀</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Starter</h3>
            <div className="text-4xl font-black text-electric-blue mb-2">Free</div>
            <p className="text-gray-300 mb-6">Perfect for testing the waters</p>
            <ul className="text-left space-y-2 mb-8">
              <li className="flex items-center">
                <span className="text-electric-blue mr-2">✓</span>5 job posts
              </li>
              <li className="flex items-center">
                <span className="text-electric-blue mr-2">✓</span>Basic matching
              </li>
              <li className="flex items-center">
                <span className="text-electric-blue mr-2">✓</span>Community access
              </li>
            </ul>
            <button 
              className="w-full bg-electric-blue text-black py-3 rounded-xl font-bold hover:bg-deep-blue transition-colors no-shadow"
              data-testid="button-get-started"
            >
              Get Started
            </button>
          </div>
          
          <div className="pricing-card glass-morphism rounded-2xl p-8 text-center transition-all duration-300 border-2 border-electric-blue" data-testid="plan-basic">
            <div className="mb-6">
              <span className="text-6xl">⚡</span>
            </div>
            <div className="bg-electric-blue text-black px-3 py-1 rounded-full text-sm font-bold mb-4 inline-block no-shadow">
              Most Popular
            </div>
            <h3 className="text-2xl font-bold mb-4">Basic</h3>
            <div className="text-4xl font-black text-electric-blue mb-2">
              $15<span className="text-lg text-gray-400">/month</span>
            </div>
            <p className="text-gray-300 mb-6">For growing startups</p>
            <ul className="text-left space-y-2 mb-8">
              <li className="flex items-center">
                <span className="text-electric-blue mr-2">✓</span>50 job posts
              </li>
              <li className="flex items-center">
                <span className="text-electric-blue mr-2">✓</span>AI matching
              </li>
              <li className="flex items-center">
                <span className="text-electric-blue mr-2">✓</span>Video resumes
              </li>
              <li className="flex items-center">
                <span className="text-electric-blue mr-2">✓</span>Analytics dashboard
              </li>
            </ul>
            <button 
              className="w-full bg-electric-blue text-black py-3 rounded-xl font-bold hover:bg-deep-blue transition-colors no-shadow"
              data-testid="button-choose-basic"
            >
              Choose Basic
            </button>
          </div>
          
          <div className="pricing-card glass-morphism rounded-2xl p-8 text-center transition-all duration-300" data-testid="plan-pro">
            <div className="mb-6">
              <span className="text-6xl">🏆</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Pro</h3>
            <div className="text-4xl font-black text-electric-blue mb-2">
              $199<span className="text-lg text-gray-400">/month</span>
            </div>
            <p className="text-gray-300 mb-6">For established companies</p>
            <ul className="text-left space-y-2 mb-8">
              <li className="flex items-center">
                <span className="text-electric-blue mr-2">✓</span>Unlimited posts
              </li>
              <li className="flex items-center">
                <span className="text-electric-blue mr-2">✓</span>Advanced AI matching
              </li>
              <li className="flex items-center">
                <span className="text-electric-blue mr-2">✓</span>Talent exchange
              </li>
              <li className="flex items-center">
                <span className="text-electric-blue mr-2">✓</span>Priority support
              </li>
              <li className="flex items-center">
                <span className="text-electric-blue mr-2">✓</span>Custom integrations
              </li>
            </ul>
            <button 
              className="w-full bg-electric-blue text-black py-3 rounded-xl font-bold hover:bg-deep-blue transition-colors no-shadow"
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
