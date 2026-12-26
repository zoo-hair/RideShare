import { useEffect } from "react";
import { useLocation } from "react-router";
import { HeroSection } from "../components/HeroSection";
import { HowItWorksSection } from "../components/HowItWorksSection";
import { BenefitsSection } from "../components/BenefitsSection";
import { FooterSection } from "../components/FooterSection";

export function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const frame = requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      }));
      return () => cancelAnimationFrame(frame);
    }
    const state = location.state as { scrollTo?: string };
    const target = state?.scrollTo;
    if (target) {
      const timer = setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
          block: 'start'
        });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location]);

  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <BenefitsSection />
      <FooterSection />
    </>
  );
}
