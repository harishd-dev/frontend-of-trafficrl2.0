import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import DemoSection from "@/components/DemoSection";
import ResultsSection from "@/components/ResultsSection";
import FutureSection from "@/components/FutureSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <ArchitectureSection />
      <DemoSection />
      <ResultsSection />
      <FutureSection />
      <FooterSection />
    </div>
  );
};

export default Index;
