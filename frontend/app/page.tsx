import { Metadata } from 'next';
import GradientBackground from "./components/gradient-background";
import HeroSection from "./components/hero-section";
import BentoFeatures from "./components/bento-features";
import LanguageMarquee from "./components/language-marquee";
import WorkflowSteps from "./components/workflow-steps";
import HomepageFaq from "./components/homepage-faq";
import dynamic from "next/dynamic";
const InteractiveSampleViewer = dynamic(() => import("./components/interactive-sample-viewer"));

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <GradientBackground />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero & Product Feature Overview */}
        <HeroSection />
        <BentoFeatures />
        
        {/* 3-Step Visual Workflow */}
        <WorkflowSteps />
        
        {/* Multilingual Support Marquee */}
        <LanguageMarquee />

        {/* Interactive Illustrative Output Viewer */}
        <InteractiveSampleViewer />

        {/* Visible FAQ Section matching FAQPage JSON-LD */}
        <HomepageFaq />
      </div>
    </main>
  );
}
