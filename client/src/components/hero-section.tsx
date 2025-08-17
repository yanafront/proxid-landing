import { useQuery } from "@tanstack/react-query";
import SwipeDemo from "./swipe-demo";
import AnimatedBackground from "./animated-background";
import { useCounterAnimation } from "@/hooks/use-counter-animation";

export default function HeroSection() {
  const { data: counters } = useQuery({
    queryKey: ["/api/counters"],
  });

  const jobSeekers = counters?.find((c: any) => c.type === "job_seekers")?.count || 842;
  const talentHunters = counters?.find((c: any) => c.type === "talent_hunters")?.count || 126;

  const animatedJobSeekers = useCounterAnimation(jobSeekers);
  const animatedTalentHunters = useCounterAnimation(talentHunters);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden" data-testid="section-hero">
      <AnimatedBackground />
      
      <div className="container mx-auto px-6 text-center z-10">
        <div className="mb-8 animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight text-shadow-none">
            Ваш стартап не умрет<br />
            <span className="color-shift">от нехватки людей.</span><br />
            <span className="text-2xl md:text-3xl font-bold text-gray-300">
              Не под нашим присмотром.
            </span>
          </h1>
        </div>
        
        <SwipeDemo />
        
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-8">
          <button 
            className="bg-gradient-to-r from-electric-blue to-electric-purple text-black px-8 py-4 rounded-xl font-black text-lg animate-pulse-glow hover:scale-105 hover:shadow-2xl hover:shadow-electric-blue/50 transition-all duration-300 no-shadow"
            data-testid="button-try-free"
          >
            Попробовать бесплатно
          </button>
          <button 
            className="bg-gradient-to-r from-electric-orange to-neon-green text-black px-8 py-4 rounded-xl font-black text-lg hover:scale-105 hover:shadow-2xl hover:shadow-electric-orange/50 transition-all duration-300 no-shadow"
            data-testid="button-watch-demo"
          >
            Смотреть 30с демо
          </button>
        </div>
        
        <div className="flex flex-col md:flex-row gap-8 justify-center text-center">
          <div className="animate-counter p-6 rounded-xl glass-morphism hover:bg-glass-orange transition-all duration-300" data-testid="counter-job-seekers">
            <div className="text-3xl font-black text-electric-orange counter-number mb-2">
              {animatedJobSeekers}
            </div>
            <div className="text-sm text-gray-300 font-medium">Ищут работу</div>
          </div>
          <div className="animate-counter p-6 rounded-xl glass-morphism hover:bg-glass-purple transition-all duration-300" data-testid="counter-talent-hunters">
            <div className="text-3xl font-black text-electric-purple counter-number mb-2">
              {animatedTalentHunters}
            </div>
            <div className="text-sm text-gray-300 font-medium">Ищут таланты</div>
          </div>
        </div>
      </div>
    </section>
  );
}
