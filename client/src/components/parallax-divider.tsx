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
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-electric-blue/5 to-transparent"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-electric-blue/30 to-transparent"></div>
      </div>
    </div>
  );
}