import { Mail, Github, Linkedin, Briefcase } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="border-t border-border py-12 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-bold text-lg">Harish D</p>
          <p className="text-muted-foreground text-sm">Reinforcement Learning Research Project</p>
          <p className="text-muted-foreground text-xs mt-1">Department of Computer Science</p>
        </div>

        <div className="flex items-center gap-4">
          {[
            { icon: Mail, href: "mailto:harish.hema04@gmail.com", label: "Email" },
            { icon: Github, href: "https://github.com/harishd-dev", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com/in/harishd-dev", label: "LinkedIn" },
            { icon: Briefcase, href: "https://harishps.vercel.app", label: "Portfolio" },
          ].map((s) => (
            <a key={s.label} href={s.href} aria-label={s.label} title={s.label}
              className="w-10 h-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-primary hover:glow-green transition-all">
              <s.icon size={18} />
            </a>
          ))}
        </div>
      </div>
      <div className="text-center mt-8 text-xs text-muted-foreground font-mono">
        © 2026 Harish — Traffic Signal Optimization Using RL
      </div>
    </footer>
  );
};

export default FooterSection;
