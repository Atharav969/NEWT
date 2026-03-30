"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function GravityTransition() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (sectionRef.current && bgRef.current && imgRef.current) {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "center center",
          scrub: 1
        }
      });

      // Background colour transitions to black
      tl.to(bgRef.current, {
        backgroundColor: '#0D0D0D'
      }, 0);

      // As background darkens, image changes blend mode and filters
      // GSAP doesn't perfectly tween blend-mode, so we handle opacity crossfade physically or step class
      
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "20% bottom",
        end: "60% center",
        onEnter: () => {
          imgRef.current?.classList.remove('img-multiply');
          imgRef.current?.classList.add('img-screen');
        },
        onLeaveBack: () => {
          imgRef.current?.classList.remove('img-screen');
          imgRef.current?.classList.add('img-multiply');
        }
      });
      
    }
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-[200vh] bg-white mt-0 md:-mt-[40vh]"
    >
      <div 
        ref={bgRef} 
        className="absolute inset-0 z-0 bg-white" 
      />
      
      <div className="sticky top-0 h-[100vh] w-full overflow-hidden flex items-center justify-center z-10 pointer-events-none">
        
        <div className="relative w-[110%] md:w-[80vw] max-w-[1200px] aspect-square transform scale-[0.85] translate-y-16">
          <Image 
            ref={imgRef}
            src="/images/robot-front.png"
            alt="NEWT Descending"
            fill
            className="object-contain filter contrast-[1.05] brightness-[1.05] transition-all duration-500"
          />
        </div>
        
      </div>
    </section>
  );
}
