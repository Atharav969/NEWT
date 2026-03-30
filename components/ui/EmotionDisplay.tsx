"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const EMOTIONS = [
  { label: "CALM", value: 94.2, color: "255, 255, 255", speed: 0.01, amp: 5, complexity: 2 },
  { label: "FOCUS", value: 88.5, color: "180, 220, 255", speed: 0.04, amp: 15, complexity: 3 },
  { label: "JOY", value: 91.0, color: "255, 200, 100", speed: 0.08, amp: 25, complexity: 5 },
  { label: "ANXIOUS", value: 42.1, color: "255, 100, 100", speed: 0.15, amp: 40, complexity: 8 },
  { label: "SAD", value: 21.4, color: "100, 150, 255", speed: 0.005, amp: 8, complexity: 1 }
];

export function EmotionDisplay({ className }: { className?: string }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % EMOTIONS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const active = EMOTIONS[activeIdx];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width;
    let height = canvas.height;
    
    let time = 0;
    let animationFrame: number;
    
    // Smooth transition variables
    let currentAmp = active.amp;
    let currentSpeed = active.speed;
    let currentComplexity = active.complexity;
    let r = 255, g = 255, b = 255;

    const rgbTarget = active.color.split(',').map(Number);
    
    const draw = () => {
      // Lerp visual variables for smooth emotion transitions
      currentAmp += (active.amp - currentAmp) * 0.05;
      currentSpeed += (active.speed - currentSpeed) * 0.05;
      currentComplexity += (active.complexity - currentComplexity) * 0.05;
      
      r += (rgbTarget[0] - r) * 0.05;
      g += (rgbTarget[1] - g) * 0.05;
      b += (rgbTarget[2] - b) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const baseRadius = Math.min(width, height) * 0.3;

      ctx.beginPath();
      for (let i = 0; i < Math.PI * 2; i += 0.02) {
        // Create noise mapping
        const noise = Math.sin(i * currentComplexity + time) * 
                      Math.cos(i * (currentComplexity * 0.5) - time * 0.5) * 
                      currentAmp;
        
        const rCurrent = baseRadius + noise;
        const x = centerX + Math.cos(i) * rCurrent;
        const y = centerY + Math.sin(i) * rCurrent;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      // Glow effect
      ctx.shadowBlur = 30;
      ctx.shadowColor = `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, 0.6)`;
      ctx.strokeStyle = `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, 1)`;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Sub-ring inner
      ctx.beginPath();
      ctx.arc(centerX, centerY, baseRadius * 0.85, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 255, 255, 0.1)`;
      ctx.lineWidth = 1;
      ctx.shadowBlur = 0;
      ctx.stroke();

      time += currentSpeed;
      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animationFrame);
  }, [active]);

  return (
    <div className={cn("flex flex-col items-center justify-center w-full", className)}>
      
      {/* Classification Label */}
      <div className="font-mono text-[11px] text-white tracking-widest mb-4 h-4 text-center">
        EMOTION: {active.label} &middot; {active.value.toFixed(1)}% <span className="animate-pulse">|</span>
      </div>

      {/* Dynamic Waveform Canvas */}
      <div className="relative w-full max-w-[320px] aspect-square flex items-center justify-center mb-8">
        <canvas 
          ref={canvasRef} 
          width={400} 
          height={400} 
          className="w-full h-full object-contain"
        />
      </div>

      {/* Mini Bar Chart */}
      <div className="flex items-end justify-center space-x-3 h-16">
        {EMOTIONS.map((emotion, i) => {
          const idleHeights = [25, 42, 18, 33, 21];
          return (
            <div key={emotion.label} className="flex flex-col items-center mt-auto">
              <div className="w-[1px] bg-white/20 h-10 relative">
                <div 
                  className={cn(
                    "absolute bottom-0 w-[1px] bg-white transition-all duration-1000",
                    i === activeIdx ? "shadow-[0_0_8px_white]" : "opacity-40"
                  )} 
                  style={{ height: i === activeIdx ? `${emotion.value}%` : `${idleHeights[i]}%` }} 
                />
              </div>
            </div>
          );
        })}
      </div>
      
    </div>
  );
}


