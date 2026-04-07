import { ArrowDown, Play } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Smart city traffic" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(hsl(152 70% 45% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(152 70% 45% / 0.3) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 opacity-0 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse-slow" />
          <span className="text-sm text-muted-foreground font-mono">Reinforcement Learning Research</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6 opacity-0 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          Traffic Signal Timing{" "}
          <span className="gradient-text">Optimization</span>{" "}
          Using Reinforcement Learning
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 opacity-0 animate-fade-up" style={{ animationDelay: "0.6s" }}>
          AI-powered traffic signal control for smarter, greener cities.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.8s" }}>
          <a href="#demo" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:brightness-110 transition-all glow-green">
            <Play size={18} />
            Watch Demo
          </a>
          <a href="#problem" className="inline-flex items-center gap-2 glass px-6 py-3 rounded-lg font-semibold hover:bg-card/80 transition-all">
            View Abstract
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#problem" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float opacity-50 hover:opacity-100 transition-opacity">
        <ArrowDown size={24} className="text-primary" />
      </a>
    </section>
  );
};

export default HeroSection;
