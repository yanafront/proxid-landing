import { useState, useEffect } from "react";

export function useCounterAnimation(target: number, duration: number = 2000) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (target === 0) return;
    
    let startTime: number;
    const startValue = 0;
    
    const animateCounter = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(startValue + (target - startValue) * easeOutCubic);
      
      setCurrent(currentValue);
      
      if (progress < 1) {
        requestAnimationFrame(animateCounter);
      }
    };
    
    requestAnimationFrame(animateCounter);
  }, [target, duration]);

  return current;
}
