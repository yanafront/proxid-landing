export default function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden" data-testid="section-cta">
      <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/20 via-deep-blue/20 to-electric-blue/20"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="text-5xl md:text-7xl font-black mb-8 text-shadow-none" data-testid="heading-cta">
          Ваша команда ждет.<br />
          <span className="color-shift">Присоединяйтесь к ProxiD сегодня.</span>
        </h2>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-12">
          <button 
            className="wow-gradient text-black px-12 py-6 rounded-2xl font-black text-xl hover:scale-105 hover:glow-pulse transition-all duration-300 no-shadow"
            data-testid="button-start-now"
          >
            Начать сейчас
          </button>
          <button 
            className="bg-gradient-to-r from-electric-purple to-neon-green text-black px-12 py-6 rounded-2xl font-black text-xl hover:scale-105 hover:shadow-2xl hover:shadow-electric-purple/50 transition-all duration-300 no-shadow"
            data-testid="button-see-how-it-works"
          >
            Как это работает
          </button>
        </div>
        
        <p className="text-gray-400 max-w-2xl mx-auto" data-testid="text-join-startups">
          Присоединяйтесь к более чем 1200 стартапам, уже использующим ProxiD для создания своих команд мечты.
        </p>
      </div>
    </section>
  );
}
