"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function MeetNewt() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lines = containerRef.current?.querySelectorAll('.clip-text');
    
    if (lines) {
      gsap.fromTo(lines, 
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }, []);

  return (
    <section ref={containerRef} className="relative w-full min-h-screen bg-[#0D0D0D] flex flex-col items-center justify-center section-padding text-white">
      
      <SectionLabel text="CHAPTER 01" className="mb-12 text-grey-600" />
      
      <div className="flex flex-col items-center justify-center mb-16 space-y-2">
        <h2 className="clip-text pb-2 font-serif text-display-lg text-white font-[300] leading-none overflow-hidden transition-transform will-change-transform">
          Not a gadget.
        </h2>
        <h2 className="clip-text pb-2 font-serif text-display-lg text-white font-[300] leading-none overflow-hidden transition-transform will-change-transform">
          Not a tool.
        </h2>
        <h2 className="clip-text pb-2 font-serif text-display-lg text-white font-[300] leading-none overflow-hidden transition-transform will-change-transform">
          <em className="italic">A companion.</em>
        </h2>
      </div>

      <p className="font-sans text-[20px] font-[300] text-grey-400 max-w-[520px] text-center leading-[1.7]">
        NEWT perceives your home, remembers every corner of it, 
        reads the emotions in your face, and responds — not with 
        commands, but with genuine intelligence.
      </p>

      <div className="w-[60px] h-[1px] bg-grey-700 mt-12" />
    </section>
  );
}
