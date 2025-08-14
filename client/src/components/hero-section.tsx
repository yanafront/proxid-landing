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
            Your startup won't die<br />
            <span className="text-electric-blue">from lack of people.</span><br />
            <span className="text-2xl md:text-3xl font-bold text-gray-300">
              Not on our watch.
            </span>
          </h1>
        </div>
        
        <SwipeDemo />
        
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-8">
          <button 
            className="bg-electric-blue text-black px-8 py-4 rounded-xl font-black text-lg animate-pulse-glow hover:scale-105 transition-transform no-shadow"
            data-testid="button-try-free"
          >
            Try for Free
          </button>
          <button 
            className="glass-morphism px-8 py-4 rounded-xl font-bold text-lg hover:glass-blue transition-colors no-shadow"
            data-testid="button-watch-demo"
          >
            Watch 30s Demo
          </button>
        </div>
        
        <div className="flex flex-col md:flex-row gap-8 justify-center text-center">
          <div className="animate-counter" data-testid="counter-job-seekers">
            <div className="text-3xl font-black text-electric-blue counter-number">
              {animatedJobSeekers}
            </div>
            <div className="text-sm text-gray-400">Looking for jobs</div>
          </div>
          <div className="animate-counter" data-testid="counter-talent-hunters">
            <div className="text-3xl font-black text-electric-blue counter-number">
              {animatedTalentHunters}
            </div>
            <div className="text-sm text-gray-400">Looking for talent</div>
          </div>
        </div>
      </div>
    </section>
  );
}
