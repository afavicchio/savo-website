import Hero from "@/components/sections/Hero";
import FlavorShowcase from "@/components/sections/FlavorShowcase";
import HowItWorks from "@/components/sections/HowItWorks";
import ValueProps from "@/components/sections/ValueProps";
import BrandStory from "@/components/sections/BrandStory";
import SocialProof from "@/components/sections/SocialProof";
import EmailSignup from "@/components/sections/EmailSignup";
import VibeSection from "@/components/sections/VibeSection";

export default function Home() {
  return (
    <>
      {/* 1. Magazine cover hero */}
      <Hero />

      {/* 2. Product section */}
      <FlavorShowcase />

      {/* 3. Use cases */}
      <HowItWorks />

      {/* 4. Value props */}
      <ValueProps />

      {/* 5. Single lifestyle break — food close-up */}
      <VibeSection
        label="VIBE: Savoring the moment"
        src="/images/lifestyle/251028_HANDLOST_SAVO_Fuji645_70094-B3-0013.jpg"
        alt="Savoring a meal"
        height="62vh"
        objectPosition="center"
      />

      {/* 6. Brand story teaser */}
      <BrandStory />

      {/* 7. Reviews */}
      <SocialProof />

      {/* 8. Email signup */}
      <EmailSignup />
    </>
  );
}
