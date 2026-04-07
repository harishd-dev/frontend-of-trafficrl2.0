import { AlertTriangle, Cloud, Timer, Brain } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const problems = [
  { icon: AlertTriangle, title: "Traffic Congestion", desc: "Growing urban populations lead to crippling gridlock, wasting billions of hours annually." },
  { icon: Cloud, title: "Air Pollution", desc: "Idling vehicles at red lights contribute significantly to CO₂ emissions and poor air quality." },
  { icon: Timer, title: "Fixed-Time Signals", desc: "Traditional signals follow rigid schedules, ignoring real-time traffic demand variations." },
  { icon: Brain, title: "Need for Adaptation", desc: "Dynamic, intelligent control can reduce delays by responding to live traffic conditions." },
];

const ProblemSection = () => {
  return (
    <section id="problem" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-primary font-mono text-sm mb-3 tracking-widest uppercase">The Challenge</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Problem Statement</h2>
          <p className="text-muted-foreground max-w-2xl mb-14 text-lg">
            Urban traffic management faces critical inefficiencies that cost economies billions and degrade quality of life.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((p, i) => (
            <AnimatedSection key={p.title} delay={i * 0.15}>
              <div className="glass rounded-xl p-6 h-full hover:glow-green transition-all duration-500 group">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <p.icon size={24} className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
