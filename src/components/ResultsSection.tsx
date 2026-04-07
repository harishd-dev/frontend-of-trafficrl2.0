import { TrendingDown, Gauge, BarChart3 } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const metrics = [
  { icon: TrendingDown, label: "Waiting Time Reduction", value: "40%", bar: 75, color: "bg-primary" },
  { icon: Gauge, label: "Faster Vehicle Clearance", value: "35%", bar: 65, color: "bg-secondary" },
  { icon: BarChart3, label: "Improved Traffic Flow", value: "50%", bar: 85, color: "bg-primary" },
];

const ResultsSection = () => {
  return (
    <section id="results" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <p className="text-primary font-mono text-sm mb-3 tracking-widest uppercase">Performance</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Result Highlights</h2>
          <p className="text-muted-foreground max-w-2xl mb-14 text-lg">
            Key improvements observed during simulation experiments compared to fixed-time baseline.
          </p>
        </AnimatedSection>

        <div className="space-y-6">
          {metrics.map((m, i) => (
            <AnimatedSection key={m.label} delay={i * 0.15}>
              <div className="glass rounded-xl p-6 hover:glow-green transition-all duration-500">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <m.icon size={20} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold">{m.label}</h4>
                      <span className="text-2xl font-bold gradient-text">{m.value}</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${m.color} animate-bar-fill`}
                        style={{ "--bar-width": `${m.bar}%`, width: `${m.bar}%` } as React.CSSProperties}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.5}>
          <p className="text-xs text-muted-foreground mt-6 text-center font-mono">
            Metrics are based on average improvements observed across multiple simulation runs comparing the RL agent to a fixed-time traffic signal baseline.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ResultsSection;
