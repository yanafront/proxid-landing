import { useEffect, useRef } from "react";

export default function ParticleBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const particles = [
      { left: "10%", top: "20%", delay: "0s" },
      { left: "20%", top: "30%", delay: "0.5s" },
      { left: "80%", top: "40%", delay: "1s" },
      { left: "70%", top: "60%", delay: "1.5s" },
      { left: "30%", top: "70%", delay: "2s" },
      { left: "90%", top: "80%", delay: "2.5s" },
    ];

    particles.forEach((particle, index) => {
      const div = document.createElement("div");
      div.className = "particle";
      div.style.left = particle.left;
      div.style.top = particle.top;
      div.style.animationDelay = particle.delay;
      containerRef.current?.appendChild(div);
    });

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0" />;
}
