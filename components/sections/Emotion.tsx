"use client";

import { SectionLabel } from "@/components/ui/SectionLabel";
import { EmotionDisplay } from "@/components/ui/EmotionDisplay";

const EMOTIONS = ["Happy", "Calm", "Focused", "Anxious", "Sad"];

export function Emotion() {
  return (
    <section className="relative w-full flex flex-col md:flex-row min-h-screen border-b border-grey-100">
      
      {/* Left Dark Side */}
      <div className="w-full md:w-1/2 bg-[#0D0D0D] py-[80px] px-[24px] md:px-[60px] flex items-center justify-center">
        <EmotionDisplay />
      </div>

      {/* Right Light Side */}
      <div className="w-full md:w-1/2 bg-white flex flex-col justify-center px-[24px] md:px-[60px] py-[80px]">
        
        <SectionLabel text="03 — EMOTION" className="mb-8" />
        
        <h2 className="font-serif text-[52px] font-[300] leading-[1.1] text-black mb-8">
          Reads the room.<br/>
          Reads you.
        </h2>

        <p className="font-sans text-[18px] font-[300] text-grey-500 leading-[1.6] mb-12 max-w-[420px]">
          NEWT detects your emotional state — happy, sad, 
          anxious, calm — and responds in kind. Warmer 
          when you&apos;re struggling. Lighter when you&apos;re well.
        </p>

        {/* Emotion Pills */}
        <div className="flex flex-wrap gap-3">
          {EMOTIONS.map(e => (
            <div 
              key={e} 
              className="h-[36px] px-5 rounded-full border border-grey-200 text-black text-[13px] font-sans flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-default interactive"
            >
              {e}
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
