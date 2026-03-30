"use client";

import { useState } from "react";
import { Navbar } from "@/components/nav/Navbar";
import { InkDropIntro } from "@/components/intro/InkDropIntro";
import { Hero } from "@/components/hero/Hero";

import { MeetNewt } from "@/components/sections/MeetNewt";
import { RobotPortrait } from "@/components/sections/RobotPortrait";
import { Perception } from "@/components/sections/Perception";
import { Memory } from "@/components/sections/Memory";
import { Emotion } from "@/components/sections/Emotion";
import { Intelligence } from "@/components/sections/Intelligence";
import { AtHome } from "@/components/sections/AtHome";
import { Engineering } from "@/components/sections/Engineering";
import { Specifications } from "@/components/sections/Specifications";
import { Manifesto } from "@/components/sections/Manifesto";
import { Footer } from "@/components/footer/Footer";

export default function Home() {
  const [introFinished, setIntroFinished] = useState(false);

  // Note: we control showing the Navbar only after intro finishes or if skipped/reloaded
  return (
    <main className="relative bg-white min-h-screen">
      
      {/* Intro Modal Overlay */}
      {!introFinished && (
        <InkDropIntro onComplete={() => setIntroFinished(true)} />
      )}

      {/* Navigation Layer */}
      <div className={`transition-opacity duration-1000 ${introFinished ? 'opacity-100' : 'opacity-0'}`}>
        <Navbar />
      </div>

      {/* The Scroll Journey */}
      <div id="story">
        <Hero />

        <MeetNewt />
      </div>

      <div id="design">
        <RobotPortrait />
        <Perception />
        <Memory />
        <Emotion />
      </div>

      <div id="intelligence">
        <Intelligence />
        <AtHome />
        <Engineering />
      </div>

      <div id="specs">
        <Specifications />
        <Manifesto />
        <Footer />
      </div>
      
    </main>
  );
}
