import React from "react";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { FeaturedCollections } from "@/components/sections/FeaturedCollections";
import { CraftsmanshipStory } from "@/components/sections/CraftsmanshipStory";
import { SignatureSareeShowcase } from "@/components/sections/SignatureSareeShowcase";
import { CelebrityStylingSection } from "@/components/sections/CelebrityStylingSection";
import { BridalTimeline } from "@/components/sections/BridalTimeline";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { InstagramShowcase } from "@/components/sections/InstagramShowcase";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-[var(--bg-page)] transition-colors duration-300">
      {/* 1. Full-screen Cinematic Luxury Hero */}
      <HeroBanner />

      {/* 2. Featured Collections (6 High-End Categories) */}
      <FeaturedCollections />

      {/* 3. Emotional Craftsmanship & Artisan Storytelling */}
      <CraftsmanshipStory />

      {/* 4. Signature Saree Showcase (Organza, Georgette, Tissue, Chiffon) */}
      <SignatureSareeShowcase />

      {/* 5. Celebrity Styling & Red Carpet Gallery */}
      <CelebrityStylingSection />

      {/* 6. Luxury Bridal Journey Timeline */}
      <BridalTimeline />

      {/* 7. Real Bride Stories & Verified Reviews */}
      <TestimonialsSection />

      {/* 8. Instagram Draping Reels & Behind-the-Scenes */}
      <InstagramShowcase />
    </div>
  );
}
