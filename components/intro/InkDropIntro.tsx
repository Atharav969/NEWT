"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

export function InkDropIntro({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const robotContainerRef = useRef<HTMLDivElement>(null);
  const flashBgRef = useRef<HTMLDivElement>(null);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !dotRef.current) return;

    // Use GSAP timeline for perfect synchronization instead of CSS classes
    const tl = gsap.timeline({
      onComplete: () => {
        setIsFinished(true);
        onComplete();
      }
    });

    // Reset initial states
    gsap.set(dotRef.current, { top: '5vh', width: 8, height: 8, scale: 1 });
    gsap.set(robotContainerRef.current, { opacity: 0, scale: 0.95, filter: 'contrast(1.2)' });
    gsap.set(flashBgRef.current, { scale: 0, opacity: 0 });

    // Phase 1: Dot falls to center
    tl.to(dotRef.current, {
      top: '50vh',
      duration: 0.45,
      ease: "power2.in"
    })
    // Phase 2: Dot expands massively to fill screen with black
    .to(dotRef.current, {
      scale: 300,
      duration: 0.6,
      ease: "expo.in"
    })
    // Phase 3: Reveal Robot inside the black void gracefully
    .to(robotContainerRef.current, {
      opacity: 1,
      scale: 1,
      duration: 1.2,
      ease: "power3.out"
    }, "-=0.2")
    // Hold
    .to({}, { duration: 0.4 })
    // Phase 4: Extreme White Flash Inversion expanding from behind robot
    .to(flashBgRef.current, {
      opacity: 1,
      scale: 300,
      duration: 0.8,
      ease: "power2.inOut"
    }, "+=0.2")
    // Hide overlay completely
    .to(containerRef.current, {
      opacity: 0,
      duration: 0.8,
      ease: "power2.out"
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  if (isFinished) return null;

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-white pointer-events-none"
    >
      
      {/* Black Expanding Drop */}
      <div 
        ref={dotRef}
        className="absolute w-[8px] h-[8px] bg-black rounded-[50%]"
        style={{ left: '50%', transform: 'translate(-50%, -50%)' }}
      />

      {/* Robot Container with screen blend */}
      <div 
        ref={robotContainerRef}
        className="relative z-20 mix-blend-screen w-[300px] md:w-[500px] aspect-[4/5]"
      >
        <Image
          src="/images/robot-front.png"
          alt="NEWT Autonomous Robot"
          fill
          priority
          className="object-contain drop-shadow-[0_0_50px_rgba(255,255,255,0.3)]"
        />
      </div>

      {/* The Inversion White Flash */}
      <div 
        ref={flashBgRef}
        className="absolute z-0 w-[10px] h-[10px] bg-white rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      />

    </div>
  );
}
