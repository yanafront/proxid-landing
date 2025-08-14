import { useState } from "react";
import { useIntersectionObserver, useParallax } from "@/hooks/use-parallax";

type AudienceType = "founder" | "intern" | "hr" | "freelancer";

const audienceContent = {
  founder: {
    title: "Our release is on fire. Our team is not. Let's fix that.",
    description: "Find pre-vetted talent faster than your competitors. Build your dream team without the nightmare hiring process."
  },
  intern: {
    title: "Get hired faster than you can say 'portfolio'.",
    description: "Skip the endless applications. Show your skills with video resumes and get matched with startups that actually want you."
  },
  hr: {
    title: "Hire without the headache.",
    description: "Cut recruitment costs by 60% and find quality candidates 3x faster. Your CEO will thank you."
  },
  freelancer: {
    title: "Meet your next team over coffee, not over months.",
    description: "Connect with startups looking for your exact skills. Build lasting partnerships that go beyond single projects."
  }
};

export default function AudienceSection() {
  const [activeAudience, setActiveAudience] = useState<AudienceType>("founder");
  const [ref, isVisible] = useIntersectionObserver(0.2);
  const scrollY = useParallax();

  return (
    <section 
      ref={ref}
      className="py-20 relative" 
      id="audience" 
      data-testid="section-audience"
      style={{ transform: `translateY(${scrollY * 0.08}px)` }}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className={`text-4xl md:text-6xl font-black mb-8 text-shadow-none transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            data-testid="heading-audience"
          >
            Who It's For
          </h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.keys(audienceContent).map((type) => (
              <button
                key={type}
                className={`px-6 py-3 rounded-xl font-bold transition-all no-shadow ${
                  activeAudience === type 
                    ? "audience-option active text-black" 
                    : "audience-option glass-morphism text-white hover:glass-blue"
                }`}
                onClick={() => setActiveAudience(type as AudienceType)}
                data-testid={`button-audience-${type}`}
              >
                I'm {type === "hr" ? "in HR" : `a ${type.charAt(0).toUpperCase() + type.slice(1)}`}
              </button>
            ))}
          </div>
          
          <div className="audience-content" data-testid={`content-${activeAudience}`}>
            <h3 className="text-3xl font-bold mb-4 text-electric-blue text-shadow-none">
              "{audienceContent[activeAudience].title}"
            </h3>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {audienceContent[activeAudience].description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
