import { useState } from "react";
import { useIntersectionObserver, useParallax } from "@/hooks/use-parallax";

type AudienceType = "founder" | "intern" | "hr" | "freelancer";

const audienceContent = {
  founder: {
    title: "Наш релиз в огне. Наша команда - нет. Давайте это исправим.",
    description: "Найдите предварительно проверенных талантов быстрее, чем ваши конкуренты. Создайте команду мечты без кошмарного процесса найма."
  },
  intern: {
    title: "Получите работу быстрее, чем успеете сказать 'портфолио'.",
    description: "Пропустите бесконечные заявки. Покажите свои навыки с помощью видео-резюме и получите совпадение со стартапами, которые действительно хотят вас."
  },
  hr: {
    title: "Нанимайте без головной боли.",
    description: "Сократите расходы на рекрутинг на 60% и найдите качественных кандидатов в 3 раза быстрее. Ваш CEO скажет вам спасибо."
  },
  freelancer: {
    title: "Познакомьтесь со своей следующей командой за кофе, а не за месяцы.",
    description: "Свяжитесь со стартапами, ищущими именно ваши навыки. Создайте долгосрочные партнерства, выходящие за рамки отдельных проектов."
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
            Для кого это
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
                Я {type === "hr" ? "в HR" : type === "founder" ? "основатель" : type === "intern" ? "стажер" : "фрилансер"}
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
