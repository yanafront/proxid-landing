import { useState, useEffect } from "react";

const cards = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
    title: "Старший Frontend разработчик",
    details: "Удаленно • $80-120k • React, TypeScript",
    alt: "Современное офисное рабочее пространство"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
    title: "Маркетинговый стажер",
    details: "Сан-Франциско • $15-20/час • Growth, Social",
    alt: "Командное сотрудничество стартапа"
  }
];

export default function SwipeDemo() {
  const [currentCard, setCurrentCard] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      
      setTimeout(() => {
        setCurrentCard((prev) => (prev + 1) % cards.length);
        setIsAnimating(false);
      }, 1000);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-center mb-8" data-testid="swipe-demo">
      <div className="relative">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className={`swipe-card glass-morphism rounded-2xl p-6 w-80 absolute transition-all duration-300 ${
              index === currentCard 
                ? "transform rotate-3 z-10" 
                : "transform -rotate-2 z-0"
            } ${
              isAnimating && index === currentCard 
                ? "translate-x-24 rotate-12 opacity-0" 
                : ""
            }`}
            data-testid={`swipe-card-${card.id}`}
          >
            <img 
              src={card.image} 
              alt={card.alt} 
              className="w-full h-32 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
            <p className="text-sm text-gray-300 mb-3">{card.details}</p>
            <div className="flex justify-between">
              <button 
                className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm no-shadow"
                data-testid="button-pass"
              >
                Пропустить
              </button>
              <button 
                className="bg-electric-blue text-black px-4 py-2 rounded-lg text-sm no-shadow"
                data-testid="button-match"
              >
                Совпадение
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
