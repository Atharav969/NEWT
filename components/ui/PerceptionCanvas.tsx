"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function PerceptionCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.width;
    let height = canvas.height;
    
    // Resize handler
    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        width = parent.offsetWidth;
        height = parent.offsetHeight;
        canvas.width = width;
        canvas.height = height;
      }
    };
    resize();
    window.addEventListener('resize', resize);

    // Bounding boxes data
    const boxes = Array.from({ length: 9 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      w: Math.random() * 60 + 20,
      h: Math.random() * 80 + 30,
      alpha: 0,
      targetAlpha: 0,
      life: 0,
      label: ["Person", "Chair", "Table", "Mug", "Door", "Bottle"][Math.floor(Math.random()*6)]
    }));

    let angle = 0;
    let animationFrame: number;

    const draw = () => {
      // Fade out effect for motion blur
      ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * 0.45;

      // Draw Grid
      ctx.strokeStyle = "rgba(0, 0, 0, 0.03)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 40) {
        ctx.moveTo(x, 0); ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += 40) {
        ctx.moveTo(0, y); ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Radar sweep
      angle -= 0.02;
      
      const beamX = centerX + Math.cos(angle) * radius;
      const beamY = centerY + Math.sin(angle) * radius;

      // Draw sweeping beam
      const gradient = ctx.createLinearGradient(centerX, centerY, beamX, beamY);
      gradient.addColorStop(0, "rgba(0, 0, 0, 0)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0.1)");
      
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, angle, angle + 0.3);
      ctx.lineTo(centerX, centerY);
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(beamX, beamY);
      ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Draw concentric rings
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.arc(centerX, centerY, radius * 0.6, 0, Math.PI * 2);
      ctx.arc(centerX, centerY, radius * 0.2, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0, 0, 0, 0.06)";
      ctx.stroke();

      // Detected objects
      boxes.forEach(box => {
        // Calculate angle from center object
        const dx = box.x - centerX;
        const dy = box.y - centerY;
        const dist = Math.sqrt(dx*dx + dy*dy);
        const objAngle = Math.atan2(dy, dx);
        
        let diff = angle - objAngle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;

        // If radar beam sweeps over object, spike alpha
        if (Math.abs(diff) < 0.2 && dist < radius) {
          box.targetAlpha = 0.8;
          box.life = 60; // frames
          if (box.life === 60) {
            // slightly randomize position gracefully to simulate live detection
            box.x += (Math.random() - 0.5) * 10;
            box.y += (Math.random() - 0.5) * 10;
          }
        }

        // Decay alpha
        box.targetAlpha = Math.max(0, box.targetAlpha - 0.01);
        box.alpha += (box.targetAlpha - box.alpha) * 0.1;

        if (box.alpha > 0.05) {
          // Inner box
          ctx.strokeStyle = `rgba(0, 0, 0, ${box.alpha})`;
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.strokeRect(box.x - box.w/2, box.y - box.h/2, box.w, box.h);
          ctx.setLineDash([]);
          
          // Corners
          const len = 6;
          ctx.lineWidth = 2;
          ctx.beginPath();
          // Top Left
          ctx.moveTo(box.x - box.w/2, box.y - box.h/2 + len);
          ctx.lineTo(box.x - box.w/2, box.y - box.h/2);
          ctx.lineTo(box.x - box.w/2 + len, box.y - box.h/2);
          // Top Right
          ctx.moveTo(box.x + box.w/2 - len, box.y - box.h/2);
          ctx.lineTo(box.x + box.w/2, box.y - box.h/2);
          ctx.lineTo(box.x + box.w/2, box.y - box.h/2 + len);
          // Bottom Left
          ctx.moveTo(box.x - box.w/2, box.y + box.h/2 - len);
          ctx.lineTo(box.x - box.w/2, box.y + box.h/2);
          ctx.lineTo(box.x - box.w/2 + len, box.y + box.h/2);
          // Bottom Right
          ctx.moveTo(box.x + box.w/2 - len, box.y + box.h/2);
          ctx.lineTo(box.x + box.w/2, box.y + box.h/2);
          ctx.lineTo(box.x + box.w/2, box.y + box.h/2 - len);
          ctx.stroke();

          // Label
          ctx.fillStyle = `rgba(0, 0, 0, ${box.alpha})`;
          ctx.font = "10px monospace";
          ctx.fillText(`${box.label} ${(box.alpha).toFixed(2)}`, box.x - box.w/2, box.y - box.h/2 - 5);
        }
      });

      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className={cn("relative w-full h-[400px] md:h-[600px] flex items-center justify-center overflow-hidden", className)}>
      <canvas ref={canvasRef} className="absolute inset-0 z-0 bg-white" />
      
      {/* Robot Silhouette Center Point */}
      <div className="relative w-[32px] h-[32px] bg-black rounded-[8px] flex items-center justify-center z-10 shadow-lg">
        <div className="w-[12px] h-[4px] bg-white rounded-full opacity-80" />
      </div>
    </div>
  );
}
