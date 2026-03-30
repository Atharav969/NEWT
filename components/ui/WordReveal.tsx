"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

interface WordRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export function WordReveal({ text, className, delay = 0 }: WordRevealProps) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (container.current) {
      const words = container.current.querySelectorAll('.word');
      
      gsap.fromTo(words, 
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.07,
          ease: "power3.out",
          delay: delay,
          scrollTrigger: {
            trigger: container.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }, [delay]);

  return (
    <div ref={container} className={cn("overflow-hidden flex flex-wrap gap-x-[0.25em]", className)}>
      {text.split(' ').map((word, i) => (
        <span key={i} className="word inline-block opacity-0 translate-y-[60px]">
          {word}
        </span>
      ))}
    </div>
  );
}
