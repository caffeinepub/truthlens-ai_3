import { Badge } from "@/components/ui/badge";
import { BarChart3, Brain, CheckCircle, FileText } from "lucide-react";
import { motion } from "motion/react";

export function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      icon: FileText,
      title: "Input Content",
      desc: "Paste any news article, headline, claim, or URL into the TruthLens analyzer. Supports text and live web content.",
      gradient: "from-blue-500 to-cyan-400",
      glow: "rgba(59,130,246,0.3)",
    },
    {
      num: "02",
      icon: Brain,
      title: "Gemini Analyzes",
      desc: "Google Gemini AI performs deep semantic analysis — checking claims, detecting bias patterns, and evaluating source credibility.",
      gradient: "from-purple-500 to-pink-500",
      glow: "rgba(139,92,246,0.3)",
    },
    {
      num: "03",
      icon: BarChart3,
      title: "Scores Generated",
      desc: "A credibility score (0–100) and confidence percentage are computed from multi-dimensional AI analysis across 150+ fact sources.",
      gradient: "from-indigo-500 to-blue-500",
      glow: "rgba(99,102,241,0.3)",
    },
    {
      num: "04",
      icon: CheckCircle,
      title: "Verdict Delivered",
      desc: "Receive a clear verdict (Real / Fake / Suspicious), a detailed explanation, key red flags, and referenced fact databases.",
      gradient: "from-teal-500 to-green-500",
      glow: "rgba(20,184,166,0.3)",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="relative py-24 px-4 sm:px-6"
      data-ocid="howitworks.section"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-0 w-64 h-64 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <Badge className="mb-4 badge-accent">Process</Badge>
          <h2 className="font-display text-4xl sm:text-5xl font-black mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Four steps from input to verdict, powered by state-of-the-art Gemini
            AI.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative glass-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all group overflow-hidden"
              >
                {/* Step number watermark */}
                <div className="absolute top-3 right-4 font-display text-6xl font-black text-foreground/[0.04] leading-none select-none">
                  {s.num}
                </div>

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center mb-4`}
                  style={{ boxShadow: `0 0 20px ${s.glow}` }}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>

                <h3 className="font-bold text-base text-foreground mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>

                {/* Connector line (not last) */}
                {i < 3 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-0.5 bg-gradient-to-r from-border to-transparent z-10" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
