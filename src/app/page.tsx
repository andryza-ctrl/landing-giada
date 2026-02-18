import Hero from "@/components/sections/hero";
import FeaturesSummary from "@/components/sections/FeaturesSummary";
import ProblemDiagnosis from "@/components/sections/ProblemDiagnosis";
import SolutionBridge from "@/components/sections/SolutionBridge";
import PlatformOverview from "@/components/sections/PlatformOverview";
import AvatarBridge from "@/components/sections/AvatarBridge";
import PracticalExamples from "@/components/sections/PracticalExamples";
import OnboardingForm from "@/components/sections/OnboardingForm";
import FAQ from "@/components/sections/faq";
import Footer from "@/components/sections/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { Suspense } from "react";
import MetaViewContent from "@/components/MetaViewContent";

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <MetaViewContent />
      <Navbar />
      
      <Hero />
      
      <FeaturesSummary />
      <ProblemDiagnosis />
      <SolutionBridge />
      <PlatformOverview />
      
      <AvatarBridge />
      
      <PracticalExamples />
        <Suspense fallback={null}>
          <OnboardingForm />
        </Suspense>
      <FAQ />
      <Footer />
    </main>
  );
}
