"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function RobotPortrait() {
  const containerRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (imgRef.current) {
      gsap.to(imgRef.current, {
        yPercent: -10,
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
      className="relative w-full flex flex-col md:flex-row bg-[#0D0D0D] overflow-hidden min-h-screen"
    >
      
      {/* Left Image Side */}
      <div className="relative w-full md:w-[60%] h-[60vh] md:h-screen bg-transparent overflow-hidden">
        {/* Parallax wrapper */}
        <div className="absolute top-[-10%] left-0 w-full h-[120%]">
          <Image 
            ref={imgRef}
            src="/images/robot-side.png"
            alt="NEWT Side Profile"
            fill
            className="object-contain object-left md:object-center img-screen filter contrast-[1.2] brightness-[1.15] sepia-[0.05] grayscale hover:scale-[1.02] transition-transform duration-[2s]"
            style={{ transform: "scaleX(-1)" }} // mirror for better flow as spec 
          />
        </div>
      </div>

      {/* Right Text Side */}
      <div className="relative w-full md:w-[40%] flex flex-col justify-center px-8 py-16 md:px-16 lg:px-24 h-auto md:h-screen z-10">
        
        <SectionLabel text="FORM" className="mb-8" />
        
        <h2 className="font-serif text-[48px] font-[300] text-white leading-[1.1] mb-8 max-w-[300px]">
          Designed to<br />belong.
        </h2>

        <p className="font-sans text-[18px] font-[300] text-grey-400 leading-[1.8] mb-12 max-w-[380px]">
          NEWT&apos;s rounded body and servo-tilting head 
          aren&apos;t aesthetic choices — they&apos;re behavioral 
          ones. Rounded forms signal safety. Tilting 
          signals attention. NEWT communicates before 
          it speaks.
        </p>

        <ul className="space-y-4">
          {[
            "Servo-articulated neck",
            "Two-wheel differential drive",
            "Front-facing camera + mic array",
            "Compact 360° sensor sweep",
            "Embedded speaker system"
          ].map((feature, idx) => (
            <li key={idx} className="flex items-center text-grey-300 font-sans text-[15px]">
              <span className="w-4 h-[1px] bg-grey-600 mr-4" />
              {feature}
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
