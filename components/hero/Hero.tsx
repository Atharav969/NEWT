"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WordReveal } from "@/components/ui/WordReveal";

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const blackPanelRef = useRef<HTMLDivElement>(null);
  const scrollLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set(".hero-robot-img", { opacity: 0 }); 
      gsap.set(blackPanelRef.current, { y: "100%" });

      // Entrance
      gsap.to(".hero-robot-img", {
        opacity: 1,
        duration: 1.2,
        delay: 0.2,
        ease: "power2.out"
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        }
      });

      // 1. Transformation: Text fades and Robot turns Gray
      tl.to(textRef.current, {
        y: -40,
        opacity: 0,
        ease: "power2.inOut",
        duration: 0.6,
      }, 0);

      tl.to(".hero-robot-img", {
        filter: "grayscale(1) contrast(1.1) brightness(0.9)",
        ease: "power1.inOut",
        duration: 0.6,
      }, 0);

      // 2. Black Curtain Rises & Text Turns White (for visibility over black)
      tl.to(blackPanelRef.current, {
        y: "0%",
        ease: "power2.inOut",
        duration: 0.8,
      }, 0);

      // Synchronize text color change for contrast
      // Targets standard text color classes
      tl.to(".hero-adaptive-text", {
        color: "#FFFFFF",
        ease: "power2.inOut",
        duration: 0.4,
      }, 0.2); // Start color shift slightly after curtain starts rising

      // 3. Scroll indicator fades
      tl.to(scrollLineRef.current, {
        opacity: 0,
        ease: "none",
        duration: 0.1,
      }, 0);

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero-container relative w-full h-[200svh]"
    >
      <div
        ref={stickyRef}
        className="sticky top-0 w-full h-[100svh] overflow-hidden bg-white"
      >
        {/* Layer 0: Background Technical Grid */}
        <div
          className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `url('data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M 40 0 L 0 0 0 40" fill="none" stroke="black" stroke-width="1"/%3E%3C/svg%3E')`,
            backgroundSize: '40px 40px'
          }}
        />

        {/* Layer 1: Black Curtain - Rises to cover the grid but stay behind robot */}
        <div
          ref={blackPanelRef}
          className="absolute inset-x-0 bottom-0 h-full bg-[#0D0D0D] z-[10]"
        />

        {/* Layer 2: Robot - Centered behind the text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-[20]">
          {/* Desktop - New Cutout */}
          <div className="hidden md:block relative w-[50vw] max-w-[800px] aspect-square">
             <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-[60%] h-[10%] bg-black/10 blur-[60px] rounded-[100%]" />
             <Image
               src="/images/robot-front.png"
               alt="NEWT Front"
               fill
               priority
               className="hero-robot-img object-contain"
               style={{ filter: "grayscale(0%) contrast(1.05) brightness(1.05)" }}
             />
          </div>
          {/* Mobile */}
          <div className="md:hidden relative w-[75vw] aspect-square">
             <div className="absolute bottom-[15%] left-1/2 -translate-x-1/2 w-[60%] h-[8%] bg-black/10 blur-[30px] rounded-[100%]" />
             <Image
               src="/images/robot-front.png"
               alt="NEWT Front"
               fill
               priority
               className="hero-robot-img object-contain"
               style={{ filter: "grayscale(0%) contrast(1.05) brightness(1.05)" }}
             />
          </div>
        </div>

        {/* Layer 3: Text Content - Centered */}
        <div
          ref={textRef}
          className="absolute inset-0 z-[30] flex flex-col items-center justify-center text-center px-6 pointer-events-none"
        >
          <div className="flex flex-col items-center justify-center">
            <SectionLabel
              text="AUTONOMOUS · EMOTIONAL · INTELLIGENT"
              className="hero-adaptive-text mb-8 opacity-0 animate-[fade-in_1s_0.4s_forwards] text-black"
            />
            <h1 className="hero-adaptive-text font-serif text-[72px] md:text-display font-[300] text-black mb-6 flex justify-center leading-[0.9] tracking-tighter drop-shadow-sm">
              <WordReveal text="NEWT." delay={0.4} />
            </h1>
            <div className="hero-adaptive-text font-sans text-[15px] md:text-[22px] font-light text-grey-600 max-w-[320px] md:max-w-[400px] opacity-0 animate-[fade-in_1s_0.8s_forwards]">
              The companion that learns your world.
            </div>
          </div>
        </div>

        {/* Layer 4: Scroll Indicator */}
        <div
          ref={scrollLineRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[40] flex flex-col items-center opacity-0 animate-[fade-in_1s_1.2s_forwards]"
        >
          <div className="relative w-[1px] h-[32px] bg-grey-200 overflow-hidden mb-2">
            <div className="absolute left-0 w-full h-[8px] bg-black animate-dot-bounce" />
          </div>
          <span className="font-sans text-[11px] text-grey-400 uppercase tracking-widest">Scroll</span>
        </div>
      </div>
    </section>
  );
}
