import AnimatedSection from "./AnimatedSection";

const blocks = [
  { title: "SUMO Simulator", sub: "Traffic environment", col: "border-secondary/40 bg-secondary/5" },
  { title: "State Extractor", sub: "Queue, density, wait", col: "border-primary/40 bg-primary/5" },
  { title: "RL Agent (DQN)", sub: "Neural network policy", col: "border-primary/40 bg-primary/5" },
  { title: "Action Executor", sub: "Signal phase control", col: "border-secondary/40 bg-secondary/5" },
];

const ArchitectureSection = () => {
  return (
    <section id="architecture" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-primary font-mono text-sm mb-3 tracking-widest uppercase">Technical Design</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">System Architecture</h2>
          <p className="text-muted-foreground max-w-2xl mb-14 text-lg">
            End-to-end pipeline from simulation to trained policy with continuous evaluation.
          </p>
        </AnimatedSection>

        {/* Block Diagram */}
        <AnimatedSection delay={0.2}>
          <div className="glass-strong rounded-2xl p-8 md:p-12">
            {/* Flow */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {blocks.map((b, i) => (
                <div key={b.title} className="relative">
                  <div className={`rounded-xl border p-5 text-center ${b.col} h-full`}>
                    <p className="font-semibold text-sm">{b.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{b.sub}</p>
                  </div>
                  {i < blocks.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-2 translate-x-0 -translate-y-1/2 text-primary font-mono text-lg">→</div>
                  )}
                </div>
              ))}
            </div>

            {/* Training loop */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="glass rounded-lg px-4 py-2 font-mono text-xs">Training Loop: episodes × steps</div>
              <span className="text-primary">→</span>
              <div className="glass rounded-lg px-4 py-2 font-mono text-xs">Evaluation: avg reward convergence</div>
              <span className="text-primary">→</span>
              <div className="glass rounded-lg px-4 py-2 font-mono text-xs">Deployment: optimized policy</div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ArchitectureSection;
