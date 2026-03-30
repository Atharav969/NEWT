"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WordReveal } from "@/components/ui/WordReveal";

export function Intelligence() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // Generic scroll reveals handled by base class
  }, []);

  return (
    <section className="relative w-full bg-white h-[90vh] flex flex-col items-center justify-center section-padding border-b border-grey-100">
      
      <h2 className="font-serif text-[60px] md:text-[80px] font-[300] text-black leading-[1.05] text-center mb-6">
        <WordReveal text="Powered by language." />
      </h2>

      <p className="font-sans text-[24px] md:text-[32px] font-[300] text-grey-400 mb-24 max-w-[600px] text-center">
        Trained AI models see the world. NEWT understands it.
      </p>

      {/* Flow Visualization */}
      <div className="relative flex items-center w-full max-w-[800px] justify-between">
        
        <div className="h-[48px] px-4 md:px-6 rounded-full border border-grey-200 flex items-center justify-center bg-white z-10 font-mono text-[12px] md:text-[14px]">
          Camera
        </div>

        <div className="h-[48px] px-4 md:px-6 rounded-full border border-grey-200 flex items-center justify-center bg-white z-10 font-mono text-[12px] md:text-[14px]">
          IMAGE
        </div>

        <div className="h-[48px] px-4 md:px-6 rounded-full border border-grey-200 flex items-center justify-center bg-white z-10 font-mono text-[12px] md:text-[14px]">
          MODEL
        </div>

        <div className="h-[48px] px-4 md:px-6 rounded-full border border-grey-200 flex items-center justify-center bg-white z-10 font-mono text-[12px] md:text-[14px]">
          Response
        </div>

        {/* Animated Background Line */}
        <div className="absolute left-[8%] right-[8%] h-[1px] bg-grey-100 top-1/2 -translate-y-1/2 z-0">
          <div ref={lineRef} className="absolute left-0 top-1/2 -translate-y-1/2 w-[8px] h-[8px] bg-robot-blue rounded-full shadow-[0_0_12px_#4A90E2] animate-[spin_1.5s_ease-in-out_infinite]" style={{ animation: 'travelLeftToRight 1.5s infinite linear' }} />
        </div>
        
      </div>

      <style jsx>{`
        @keyframes travelLeftToRight {
          0% { left: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
      `}</style>

      <div className="mt-16 font-mono text-[12px] text-grey-400">
        The dot represents a live inference request · 40-200ms
      </div>

    </section>
  );
}
