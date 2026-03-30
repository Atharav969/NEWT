"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WordReveal } from "@/components/ui/WordReveal";

export function AtHome() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (imgRef.current) {
      gsap.to(imgRef.current, {
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-[100vh] overflow-hidden flex items-end padding-b-[4vh]"
    >
      
      {/* Background Image Image 3 */}
      <div className="absolute inset-0 z-0 bg-black">
        <Image 
          ref={imgRef}
          src="/images/robot-home.png"
          alt="NEWT at home"
          fill
          className="object-cover object-center filter grayscale contrast-[1.08] brightness-[1.12]"
          style={{ transformOrigin: "center center" }}
        />
        
        {/* Warm Overlay & Gradient */}
        <div className="absolute inset-0 bg-[#F5F3F0]/10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-[24px] md:px-[60px] pb-[40px] md:pb-[80px]">
        <h2 className="font-serif text-[44px] md:text-[60px] font-[300] text-white leading-[1.1] mb-6 shadow-sm">
          <WordReveal text="At home" />
          <WordReveal text="in your home." delay={0.2} />
        </h2>
        
        <p className="font-sans text-[16px] md:text-[18px] font-[300] text-white/70 leading-[1.6] max-w-[420px]">
          NEWT is designed for indoor living. Quiet, compact, 
          and completely obstacle-aware.
        </p>
      </div>

    </section>
  );
}
