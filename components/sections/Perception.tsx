"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { PerceptionCanvas } from "@/components/ui/PerceptionCanvas";

export function Perception() {
  return (
    <section className="relative w-full min-h-screen bg-white text-black section-padding flex flex-col md:flex-row items-center border-b border-grey-100">
      
      {/* Left Text */}
      <div className="w-full md:w-[45%] flex flex-col justify-center pr-0 md:pr-12 mb-16 md:mb-0">
        
        <SectionLabel text="01 — PERCEPTION" className="mb-8" />
        
        <h2 className="font-serif text-[52px] font-[300] leading-[1.1] mb-6">
          It sees what you see.
        </h2>
        
        <p className="font-sans text-[21px] font-[300] text-grey-500 leading-[1.6] mb-12">
          NEWT&apos;s camera feeds a real-time vision pipeline — 
          detecting objects, people, pets, rooms. It builds a spatial 
          model of your home, updated every second.
        </p>

        <div className="flex flex-row space-x-8 md:space-x-12">
          
          <div className="flex flex-col space-y-2">
            <span className="font-mono text-[11px] text-grey-400">OBJECTS</span>
            <span className="font-sans text-[28px] font-[500] text-black tracking-tight">200+ types</span>
          </div>
          
          <div className="flex flex-col space-y-2">
            <span className="font-mono text-[11px] text-grey-400">ROOMS</span>
            <span className="font-sans text-[28px] font-[500] text-black tracking-tight">Mapped</span>
          </div>

          <div className="flex flex-col space-y-2">
            <span className="font-mono text-[11px] text-grey-400">PEOPLE & PETS</span>
            <span className="font-sans text-[28px] font-[500] text-black tracking-tight">Tracked</span>
          </div>

        </div>

      </div>

      {/* Right Canvas */}
      <div className="w-full md:w-[55%] flex justify-center h-full">
        <PerceptionCanvas />
      </div>

    </section>
  );
}
