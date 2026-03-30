"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

interface AnnotationProps {
  label: string;
  x: string | number;
  y: string | number;
  width: number;
  direction?: 'left' | 'right';
  className?: string;
}

export function AnnotationLine({ label, x, y, width, direction = 'left', className }: AnnotationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    tl.fromTo(dotRef.current, 
      { scale: 0, opacity: 0 }, 
      { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
    )
    .fromTo(lineRef.current, 
      { strokeDashoffset: width }, 
      { strokeDashoffset: 0, duration: 0.6, ease: "power2.out" },
      "-=0.2"
    )
    .fromTo(textRef.current, 
      { opacity: 0, y: 5 }, 
      { opacity: 1, y: 0, duration: 0.4 },
      "-=0.2"
    );

  }, [width]);

  return (
    <div 
      ref={containerRef}
      className={cn("absolute pointer-events-none flex items-center", className)}
      style={{ 
        left: typeof x === 'number' ? `${x}%` : x, 
        top: typeof y === 'number' ? `${y}%` : y,
        flexDirection: direction === 'left' ? 'row-reverse' : 'row'
      }}
    >
      <svg width={width} height="4" className="overflow-visible">
        <circle 
          ref={dotRef}
          cx={direction === 'left' ? width : 0} 
          cy="2" 
          r="4" 
          fill="#4A4A4A" 
        />
        <line 
          ref={lineRef}
          x1={direction === 'left' ? width : 0} 
          y1="2" 
          x2={direction === 'left' ? 0 : width} 
          y2="2" 
          stroke="#4A4A4A" 
          strokeWidth="0.5" 
          strokeDasharray="4 2"
          strokeDashoffset={width}
          style={{ strokeDasharray: width }}
        />
      </svg>
      <div 
        ref={textRef}
        className={cn(
          "font-mono text-[11px] text-grey-500 whitespace-nowrap",
          direction === 'left' ? "pr-3" : "pl-3"
        )}
      >
        {label}
      </div>
    </div>
  );
}
