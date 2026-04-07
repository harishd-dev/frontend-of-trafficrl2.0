import { Eye, Zap, Award, ArrowRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const SolutionSection = () => {
  return (
    <section id="solution" className="section-padding bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-primary font-mono text-sm mb-3 tracking-widest uppercase">Our Approach</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Proposed Solution</h2>
          <p className="text-muted-foreground max-w-2xl mb-14 text-lg">
            We model each intersection as a Reinforcement Learning agent that learns optimal signal timing through trial and error.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* RL Process */}
          <AnimatedSection delay={0.1}>
            <div className="space-y-6">
              {[
                { icon: Eye, label: "Observations", desc: "Traffic density, vehicle waiting time, queue length at each lane", color: "text-secondary" },
                { icon: Zap, label: "Actions", desc: "Control signal phases — deciding green, yellow, red durations", color: "text-primary" },
                { icon: Award, label: "Rewards", desc: "Minimize total waiting time and reduce congestion levels", color: "text-yellow-400" },
              ].map((item, i) => (
                <div key={item.label} className="glass rounded-xl p-5 flex items-start gap-4 hover:glow-green transition-all duration-500">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon size={20} className={item.color} />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{item.label}</h4>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Agent-Environment Diagram */}
          <AnimatedSection delay={0.3}>
            <div className="glass-strong rounded-2xl p-8">
              <h4 className="text-sm font-mono text-muted-foreground mb-6 text-center tracking-widest uppercase">Agent ↔ Environment Loop</h4>
              <div className="flex flex-col items-center gap-4">
                <div className="w-full max-w-xs bg-primary/10 border border-primary/30 rounded-xl p-4 text-center">
                  <p className="font-semibold text-primary">RL Agent</p>
                  <p className="text-xs text-muted-foreground mt-1">Q-Learning / DQN Policy</p>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground text-sm">
                  <span className="flex items-center gap-1">Action <ArrowRight size={14} /></span>
                </div>
                <div className="w-full max-w-xs bg-secondary/10 border border-secondary/30 rounded-xl p-4 text-center">
                  <p className="font-semibold text-secondary">Traffic Environment</p>
                  <p className="text-xs text-muted-foreground mt-1">SUMO Simulation</p>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground text-sm">
                  <span className="flex items-center gap-1">State + Reward <ArrowRight size={14} className="rotate-180" /></span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
