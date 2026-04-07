import { ExternalLink } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const DemoSection = () => {
  return (
    <section id="demo" className="section-padding bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <p className="text-primary font-mono text-sm mb-3 tracking-widest uppercase">Live Preview</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Project Demo</h2>
          <p className="text-muted-foreground max-w-2xl mb-6 text-lg">
            Explore the live deployed demo of the traffic signal optimization system.
          </p>
          <a
            href="https://trafficrl2-0.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline mb-10"
          >
            Open in new tab <ExternalLink size={16} />
          </a>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="glass-strong rounded-2xl overflow-hidden glow-blue">
            <div className="aspect-video relative">
              <iframe
                src="https://trafficrl2-0.vercel.app/"
                className="w-full h-full border-0"
                title="Project Demo Preview"
                loading="lazy"
                sandbox="allow-scripts allow-same-origin"
              />
              <a
                href="https://trafficrl2-0.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-10 cursor-pointer"
                aria-label="Open demo in new tab"
              />
            </div>
            <div className="px-6 py-4 border-t border-border">
              <p className="text-sm text-muted-foreground font-mono">
                Live preview of the RL Traffic Signal Optimization demo hosted at trafficrl2-0.vercel.app
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default DemoSection;
