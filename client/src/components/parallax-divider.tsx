import { useParallax } from "@/hooks/use-parallax";

interface ParallaxDividerProps {
  direction?: "up" | "down";
  intensity?: number;
  className?: string;
}

export default function ParallaxDivider({ 
  direction = "up", 
  intensity = 0.5,
  className = ""
}: ParallaxDividerProps) {
  const scrollY = useParallax();
  
  const transform = direction === "up" 
    ? `translateY(${scrollY * intensity}px)` 
    : `translateY(${-scrollY * intensity}px)`;

  return (
    <div 
      className={`relative h-32 overflow-hidden ${className}`}
      style={{ transform }}
    >
      <div className="absolute inset-0 wow-gradient opacity-10"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full h-0.5 wow-gradient opacity-50"></div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-1/2 h-px bg-gradient-to-r from-electric-orange via-electric-purple to-neon-green opacity-70"></div>
      </div>
    </div>
  );
}