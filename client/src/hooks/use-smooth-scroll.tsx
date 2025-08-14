import { useCallback } from "react";

// Sequential scroll state management
let isScrolling = false;
let scrollQueue: string[] = [];

export function useSmoothScroll() {
  const processScrollQueue = useCallback(() => {
    if (scrollQueue.length === 0) {
      isScrolling = false;
      return;
    }

    const sectionId = scrollQueue.shift()!;
    const element = document.getElementById(sectionId);
    
    if (!element) {
      processScrollQueue();
      return;
    }

    const headerHeight = 80;
    const targetPosition = element.offsetTop - headerHeight;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 1200;
    
    let start: number;

    const easeInOutCubic = (t: number): number => {
      return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    };

    const animation = (currentTime: number) => {
      if (start === undefined) start = currentTime;
      const timeElapsed = currentTime - start;
      const progress = Math.min(timeElapsed / duration, 1);
      
      const easedProgress = easeInOutCubic(progress);
      window.scrollTo(0, startPosition + distance * easedProgress);
      
      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      } else {
        // Animation complete, process next in queue after small delay
        setTimeout(() => processScrollQueue(), 150);
      }
    };

    requestAnimationFrame(animation);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    scrollQueue.push(sectionId);
    
    if (!isScrolling) {
      isScrolling = true;
      processScrollQueue();
    }
  }, [processScrollQueue]);

  return scrollToSection;
}