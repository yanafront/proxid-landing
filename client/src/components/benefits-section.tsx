export default function BenefitsSection() {
  return (
    <section className="py-20" id="benefits" data-testid="section-benefits">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-8 text-shadow-none" data-testid="heading-benefits">
            Why ProxiD?
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="glass-morphism rounded-2xl p-8 text-center hover:glass-blue transition-all hover:-translate-y-2" data-testid="benefit-speed">
            <div className="bg-electric-blue text-black p-4 rounded-xl inline-block mb-6 no-shadow">
              <span className="text-3xl">⚡</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Speed</h3>
            <div className="text-4xl font-black text-electric-blue mb-2">60%</div>
            <p className="text-gray-300">Faster hiring than traditional methods</p>
          </div>
          
          <div className="glass-morphism rounded-2xl p-8 text-center hover:glass-blue transition-all hover:-translate-y-2" data-testid="benefit-savings">
            <div className="bg-electric-blue text-black p-4 rounded-xl inline-block mb-6 no-shadow">
              <span className="text-3xl">💰</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Savings</h3>
            <div className="text-4xl font-black text-electric-blue mb-2">$20K+</div>
            <p className="text-gray-300">Average yearly savings per company</p>
          </div>
          
          <div className="glass-morphism rounded-2xl p-8 text-center hover:glass-blue transition-all hover:-translate-y-2" data-testid="benefit-cost">
            <div className="bg-electric-blue text-black p-4 rounded-xl inline-block mb-6 no-shadow">
              <span className="text-3xl">📊</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Cost</h3>
            <div className="text-4xl font-black text-electric-blue mb-2">60%</div>
            <p className="text-gray-300">Cheaper than traditional recruitment agencies</p>
          </div>
        </div>
      </div>
    </section>
  );
}
