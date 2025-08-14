export default function ProblemSection() {
  return (
    <section className="py-20 parallax-section" id="problem" data-testid="section-problem">
      <div className="container mx-auto px-6 text-center">
        <h2 
          className="text-4xl md:text-6xl font-black mb-16 glitch-text text-shadow-none" 
          data-text="The Problem"
          data-testid="heading-problem"
        >
          The Problem
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="glass-morphism rounded-2xl p-8 hover:glass-blue transition-colors" data-testid="stat-time-wasted">
            <div className="text-5xl font-black text-electric-blue mb-4">40%</div>
            <h3 className="text-xl font-bold mb-2">Time Wasted</h3>
            <p className="text-gray-300">Employee time lost in inefficient hiring processes</p>
          </div>
          
          <div className="glass-morphism rounded-2xl p-8 hover:glass-blue transition-colors" data-testid="stat-overpaying">
            <div className="text-5xl font-black text-electric-blue mb-4">67%</div>
            <h3 className="text-xl font-bold mb-2">Overpaying</h3>
            <p className="text-gray-300">Companies spend too much on recruitment agencies</p>
          </div>
          
          <div className="glass-morphism rounded-2xl p-8 hover:glass-blue transition-colors" data-testid="stat-months">
            <div className="text-5xl font-black text-electric-blue mb-4">3+</div>
            <h3 className="text-xl font-bold mb-2">Months</h3>
            <p className="text-gray-300">Average time for interns to land their first job</p>
          </div>
        </div>
      </div>
    </section>
  );
}
