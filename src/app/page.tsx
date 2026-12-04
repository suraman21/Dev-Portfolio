import { HeroSection } from "@/components/sections/HeroSection";
import { HowIBuildDeck } from "@/components/cinema/HowIBuildDeck";
import { SelectedWorkReel } from "@/components/cinema/SelectedWorkReel";
import { DeveloperProfileSection } from "@/components/sections/DeveloperProfileSection";
import { TestimonialsAndContactSection } from "@/components/sections/TestimonialsAndContactSection";

export default function HomePage() {
  return (
    <>
      {/* 1. Opening Hero + Signature Interactive 3D Product Stack */}
      <HeroSection />

      {/* 2. Sticky Full-Screen Multi-Slide Story ("What I Build") */}
      <HowIBuildDeck />

      {/* 3. "Selected Work" — desktop: pinned horizontal scroll · touch: native swipe carousel */}
      <SelectedWorkReel />

      {/* 4. Developer Profile & Portrait Showcase */}
      <DeveloperProfileSection />

      {/* 5. Client Testimonials & Direct Contact CTA */}
      <TestimonialsAndContactSection />
    </>
  );
}
