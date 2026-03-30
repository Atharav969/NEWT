"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WordReveal } from "@/components/ui/WordReveal";
import { Button } from "@/components/ui/Button";

export function Manifesto() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (containerRef.current) {
      const texts = containerRef.current.querySelectorAll('.fade-up');
      gsap.fromTo(texts,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen bg-black flex flex-col items-center justify-center px-4 overflow-hidden"
    >

      {/* Subtle Noise Texture */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: `url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.85\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')` }}
      />

      {/* Particle Effect - Simple CSS dots for performance without ThreeJS */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden">
        {/* We use a static approach to simulate the 300 particle cloud using minimal DOM / pseudo elements if necessary, or just skip it per spec allowance "optional Three.js" - we will leave it as pure black depth */}
        <div className="absolute w-[80vmax] h-[80vmax] -top-[10%] -left-[10%] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0,transparent_100%)] rounded-full animate-pulse blur-3xl" />
        <div className="absolute w-[60vmax] h-[60vmax] top-[40%] left-[40%] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.01)_0,transparent_100%)] rounded-full animate-float blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-[80%]">
        <span className="fade-up font-mono text-[11px] text-grey-600 tracking-widest mb-16">
          NEWT · 2025
        </span>

        <h2 className="font-serif text-[44px] sm:text-[6vw] md:text-[88px] font-[300] text-white leading-[1.05] mb-12">
          <WordReveal text="Machines that understand people are no longer science fiction." />
        </h2>

        <p className="fade-up font-sans text-[16px] md:text-[17px] font-[300] text-grey-500 max-w-[500px] leading-[1.6] mb-16 px-4">
          NEWT is an  project — built to explore What it means when AI moves into your space, learns your world, and cares about your wellbeing.
        </p>

        <div className="fade-up flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Button variant="clear" size="large" className="bg-white text-black hover:bg-transparent hover:text-white">
            Get Project Updates
          </Button>
          <Button variant="clear" size="large" className="bg-transparent border-white text-white hover:bg-white hover:text-black">
            View on GitHub &rarr;
          </Button>
        </div>
      </div>

    </section>
  );
}
