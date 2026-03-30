"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Story", "Design", "Intelligence", "Specs"];

  return (
    <nav 
      className={cn(
        "fixed top-0 w-full z-50 h-[64px] flex items-center justify-between px-6 transition-all duration-400 ease-in-out",
        scrolled ? "backdrop-blur-xl bg-white/80 border-b border-grey-100" : "bg-transparent border-b border-transparent"
      )}
    >
      {/* Left: Brand */}
      <div className="flex items-center space-x-3 cursor-pointer select-none">
        <span className="font-sans font-semibold text-[16px] tracking-tight text-black mt-[1px]">NEWT</span>
      </div>

      {/* Center: Links (Desktop) */}
      <div className="hidden md:flex items-center space-x-10 relative">
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={(e) => {
              e.preventDefault();
              const target = document.querySelector(`#${link.toLowerCase()}`);
              if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="relative font-sans text-[14px] text-grey-600 hover:text-black transition-colors duration-200"
            onMouseEnter={() => setActive(link)}
            onMouseLeave={() => setActive(null)}
          >
            {link}
            
            {/* Active Indicator (simplified Framer Motion alternative) */}
            <span 
              className={cn(
                "absolute -bottom-2 left-1/2 -translate-x-1/2 w-[4px] h-[4px] rounded-full bg-black transition-all duration-300",
                active === link ? "opacity-100 scale-100" : "opacity-0 scale-50"
              )} 
            />
          </a>
        ))}
      </div>

      {/* Right: Reserve */}
      <div>
        <Button variant="solid">Reserve</Button>
      </div>
    </nav>
  );
}
