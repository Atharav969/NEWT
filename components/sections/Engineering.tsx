"use client";

import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnnotationLine } from "@/components/ui/AnnotationLine";

export function Engineering() {
  return (
    <section className="relative w-full flex flex-col md:flex-row min-h-screen bg-[#F4F4F6] border-b border-grey-100 overflow-hidden">
      
      {/* Left Text */}
      <div className="w-full md:w-[40%] flex flex-col justify-center px-[24px] md:px-[60px] py-[60px] md:py-[120px] z-10">
        
        <SectionLabel text="ENGINEERING" className="mb-8" />
        
        <h2 className="font-serif text-display-lg font-[300] text-black leading-[1.05] mb-8">
          Built with<br/>intent.
        </h2>

        <p className="font-sans text-[18px] font-[300] text-grey-500 leading-[1.6] max-w-[380px]">
          Every component of NEWT is chosen for 
          purpose. The Raspberry Pi 5 runs local 
          perception while offloading reasoning to 
          connected Trained AI models. Intelligence, 
          distributed.
        </p>

      </div>

      {/* Right CAD Image */}
      <div className="relative w-full md:w-[60%] h-[60vh] md:h-screen flex items-center justify-center p-8">
        
        <div className="relative w-[120%] h-[120%] lg:w-[100%] lg:h-[100%] max-w-[800px] aspect-square flex items-center justify-center">
          <Image 
            src="/images/robot-cad.png"
            alt="NEWT CAD Render"
            fill
            className="object-contain filter grayscale contrast-[1.2] brightness-[1.05]"
            style={{ clipPath: "inset(5% 5% 8% 15%)", mixBlendMode: 'multiply' }}
          />

        </div>

      </div>

    </section>
  );
}
