import HeroFood from "@/components/sections/HeroFood";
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

export default function FoodLanding() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <MetaViewContent />
      <Navbar />
      
      <HeroFood />
      
      <FeaturesSummary variant="food" />
      <ProblemDiagnosis variant="food" />
      <SolutionBridge />
      <PlatformOverview />
      
      <AvatarBridge />
      
      <PracticalExamples />
      <Suspense fallback={<div className="h-screen flex items-center justify-center">Caricamento...</div>}>
        <OnboardingForm />
      </Suspense>
      <FAQ />
      <Footer />
    </main>
  );
}
