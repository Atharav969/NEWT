"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "@/components/ui/SectionLabel";

const hardwareSpecs = [
  { label: "Processing Unit", value: "Raspberry Pi 5, 8GB RAM" },
  { label: "AI Inference", value: "Trained Vision-Language Models" },
  { label: "Connectivity", value: "WebSocket · Public Network · Wi-Fi" },
  { label: "Drive System", value: "Two-Wheel Differential · DC Motors" },
  { label: "Articulation", value: "Servo Neck · ±45° Tilt · ±90° Pan" },
  { label: "Sensing", value: "Camera · Microphone · IR Proximity" },
  { label: "Audio", value: "Integrated Speaker System" }
];

const softwareSpecs = [
  { label: "Vision Pipeline", value: "Real-time + Deep (dual-layer)" },
  { label: "Memory Model", value: "Persistent Spatial World Graph" },
  { label: "Emotion Detection", value: "5 States · Facial Landmark Analysis" },
  { label: "Language", value: "Natural Language · AI Generated" },
  { label: "Navigation", value: "Autonomous · Obstacle-Aware · Follow" }
];

const perfSpecs = [
  { label: "Object Recognition", value: "200+ Types" },
  { label: "Emotion Accuracy", value: "Continuous Real-time Analysis" },
  { label: "Response Latency", value: "40–200ms (inference dependent)" },
  { label: "Operating Range", value: "Indoor · Unlimited floor area" }
];

export function Specifications() {
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const rows = tableRef.current?.querySelectorAll('.spec-row');
    if (rows) {
      gsap.fromTo(rows,
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.04,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tableRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }, []);

  const renderSection = (title: string, data: { label: string, value: string }[]) => (
    <div className="mb-16 w-full max-w-[800px]">
      <div className="font-mono text-[13px] text-black font-[500] tracking-widest uppercase mb-4 pl-0">
        {title}
      </div>
      <div className="w-full h-[1px] bg-black mb-2" />
      {data.map((row, i) => (
        <div key={i} className="spec-row flex flex-row items-baseline justify-between py-4 border-b border-grey-100 will-change-transform">
          <div className="w-[35%] md:w-[40%] font-sans text-[11px] md:text-[13px] text-grey-400 uppercase tracking-tight pr-4">
            {row.label}
          </div>
          <div className="w-[65%] md:w-[60%] font-mono text-[13px] md:text-[15px] text-black font-[500] text-right md:text-left break-words">
            {row.value}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section className="relative w-full bg-white section-padding flex flex-col items-center">

      <div className="w-full max-w-[800px] mb-20 text-center md:text-left flex flex-col items-center md:items-start">
        <SectionLabel text="SPECIFICATIONS" className="mb-6" />
        <h2 className="font-serif text-[42px] md:text-[52px] font-[300] leading-[1.05] text-black">
          Every number tells a story.
        </h2>
      </div>

      <div ref={tableRef} className="w-full flex flex-col items-center">
        {renderSection("HARDWARE", hardwareSpecs)}
        {renderSection("SOFTWARE", softwareSpecs)}
        {renderSection("PERFORMANCE", perfSpecs)}
      </div>

    </section>
  );
}
