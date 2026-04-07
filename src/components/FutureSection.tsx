import { Network, Wifi, Globe, Cpu } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const items = [
  { icon: Network, text: "Multi-agent RL for multi-intersection grids" },
  { icon: Wifi, text: "Integration with IoT sensors for real-time data" },
  { icon: Globe, text: "Real-time deployment in smart city infrastructure" },
  { icon: Cpu, text: "Edge computing for low-latency signal control" },
];

const FutureSection = () => {
  return (
    <section id="future" className="section-padding bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <p className="text-primary font-mono text-sm mb-3 tracking-widest uppercase">What's Next</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Future Scope</h2>
          <p className="text-muted-foreground max-w-2xl mb-14 text-lg">
            Expanding the framework toward scalable, real-world smart city deployments.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.12}>
              <div className="glass rounded-xl p-5 flex items-center gap-4 hover:glow-blue transition-all duration-500 group">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0 group-hover:bg-secondary/20 transition-colors">
                  <item.icon size={20} className="text-secondary" />
                </div>
                <p className="font-medium text-sm">{item.text}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FutureSection;
