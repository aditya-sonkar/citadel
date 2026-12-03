"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import WhyCitadel from "@/components/landing/WhyCitadel";
import UseCases from "@/components/landing/UseCases";
import Pricing from "@/components/landing/pricing";
import FAQ from "@/components/landing/FAQ";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";
import { warmUpBackend } from "@/lib/axios";

const subscribeToAuth = (callback: () => void) => {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
};

const getAuthSnapshot = () => !!localStorage.getItem("citadel_token");
const getAuthServerSnapshot = () => false;

export default function Home() {
  const isLoggedIn = useSyncExternalStore(
    subscribeToAuth,
    getAuthSnapshot,
    getAuthServerSnapshot
  );
  const [activeSection, setActiveSection] = useState("SECURE YOUR PERIMETER");

  useEffect(() => {
    document.documentElement.classList.add("dark");
    warmUpBackend();

    // Intersection Observer to track visible sections
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionName = entry.target.getAttribute("data-section-name");
            if (sectionName) {
              setActiveSection(sectionName);
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    const elements = document.querySelectorAll("[data-section-name]");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        anchors: true,
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      }}
    >
      <div className="w-full min-h-screen bg-transparent text-zinc-900 dark:text-white font-display select-none antialiased relative">
        {/* ── Fixed Navbar ── */}
        <Navbar isLoggedIn={isLoggedIn} activeSection={activeSection} />

        {/* ── Main Content ── */}
        <main className="relative z-10 w-full flex flex-col">
          <div id="home" data-section-name="SECURE YOUR PERIMETER">
            <Hero />
          </div>
          <div id="how-it-works" data-section-name="HOW IT WORKS">
            <WhyCitadel />
          </div>
          <div data-section-name="FEATURES">
            <UseCases />
          </div>
          <div data-section-name="PRICING">
            <Pricing />
          </div>
          <div id="faq" data-section-name="KNOWLEDGE BASE">
            <FAQ />
          </div>
          <div id="cta" data-section-name="GET STARTED">
            <CTA />
          </div>
          <Footer />
        </main>
      </div>
    </ReactLenis>
  );
}
