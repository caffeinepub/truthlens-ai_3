import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight, Shield, Sparkles, Zap } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  onOpenApiKey: () => void;
}

export function HeroSection({ onOpenApiKey }: HeroSectionProps) {
  const badges = [
    {
      icon: Shield,
      label: "AI Verified",
      color: "text-blue-400 border-blue-500/30 bg-blue-500/5",
    },
    {
      icon: Zap,
      label: "Real-Time Analysis",
      color: "text-purple-400 border-purple-500/30 bg-purple-500/5",
    },
    {
      icon: Sparkles,
      label: "Powered by Gemini",
      color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/5",
    },
  ];

  return (
    <section
      id="home"
      className="relative pt-28 pb-24 px-4 sm:px-6 min-h-screen flex items-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/4 left-1/6 w-[500px] h-[500px] rounded-full animate-blob"
          style={{
            background:
              "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)",
            transform:
              "translate(calc(var(--mx,0) * -12px), calc(var(--my,0) * -12px))",
            transition: "transform 0.15s ease-out",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/6 w-[400px] h-[400px] rounded-full animate-blob-delay"
          style={{
            background:
              "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)",
            transform:
              "translate(calc(var(--mx,0) * 10px), calc(var(--my,0) * 10px))",
            transition: "transform 0.15s ease-out",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(99,102,241,0.05) 0%, transparent 70%)",
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-semibold text-blue-400 border border-blue-500/20">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                AI-Powered Misinformation Detection
              </span>
            </motion.div>

            <motion.h1
              className="font-display text-5xl sm:text-6xl xl:text-7xl font-black leading-[1.06] tracking-tight"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Detect <span className="gradient-text">Misinformation</span>
              <br />
              in Real&#8209;Time
            </motion.h1>

            <motion.p
              className="text-lg text-muted-foreground leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              TruthLens AI harnesses Google Gemini to instantly analyze news
              articles, URLs, and social media posts — delivering credibility
              scores, bias detection, and clear fact-checked explanations.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <a href="#demo">
                <Button
                  data-ocid="hero.demo.primary_button"
                  className="btn-primary gap-2 px-8 py-3 text-base h-auto"
                >
                  Try Live Demo <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
              <a
                href="#how-it-works"
                data-ocid="hero.howitworks.link"
                className="inline-flex items-center gap-1.5 px-6 py-3 text-sm font-semibold text-muted-foreground hover:text-foreground glass-card rounded-full border border-border hover:border-primary/30 transition-all"
              >
                See How It Works <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {badges.map((b) => {
                const BIcon = b.icon;
                return (
                  <span
                    key={b.label}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${b.color}`}
                  >
                    <BIcon className="w-3 h-3" /> {b.label}
                  </span>
                );
              })}
            </motion.div>
          </div>

          {/* Right — 3D shield visual */}
          <motion.div
            className="relative flex items-center justify-center h-[480px]"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              transform:
                "perspective(1000px) rotateY(calc(var(--mx,0) * 3deg)) rotateX(calc(var(--my,0) * -2deg))",
              transition: "transform 0.2s ease-out",
            }}
          >
            {/* Rings */}
            <div className="absolute w-80 h-80 rounded-full border border-primary/10 animate-pulse-ring" />
            <div
              className="absolute w-64 h-64 rounded-full border border-primary/15"
              style={{ animation: "spin-slow 18s linear infinite" }}
            />
            <div
              className="absolute w-48 h-48 rounded-full border border-secondary/20"
              style={{ animation: "spin-slow 12s linear infinite reverse" }}
            />

            {/* Orbit dots */}
            {[0, 60, 120, 180, 240, 300].map((deg, i) => (
              <div
                key={deg}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  background: i % 2 === 0 ? "#60a5fa" : "#a855f7",
                  boxShadow:
                    i % 2 === 0 ? "0 0 8px #60a5fa" : "0 0 8px #a855f7",
                  transform: `rotate(${deg}deg) translateX(128px)`,
                }}
              />
            ))}

            {/* Shield */}
            <motion.div
              className="relative z-10 animate-float"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <svg
                width="140"
                height="160"
                viewBox="0 0 140 160"
                fill="none"
                role="img"
                aria-label="TruthLens AI Shield"
              >
                <defs>
                  <linearGradient
                    id="sg"
                    x1="0"
                    y1="0"
                    x2="140"
                    y2="160"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                  <filter id="gf">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <path
                  d="M70 6L12 30v46c0 34 24 64 58 76 34-12 58-42 58-76V30L70 6z"
                  fill="url(#sg)"
                  opacity="0.9"
                  filter="url(#gf)"
                />
                <path
                  d="M70 6L12 30v46c0 34 24 64 58 76 34-12 58-42 58-76V30L70 6z"
                  fill="none"
                  stroke="url(#sg)"
                  strokeWidth="1.5"
                />
                <text
                  x="70"
                  y="100"
                  textAnchor="middle"
                  fill="white"
                  fontSize="32"
                  fontWeight="900"
                  fontFamily="sans-serif"
                >
                  AI
                </text>
              </svg>
            </motion.div>

            {/* Floating info cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute top-8 right-4 glass-card rounded-xl px-3 py-2 text-xs font-semibold text-green-400 flex items-center gap-1.5"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              REAL — 94% confidence
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.0 }}
              className="absolute bottom-20 left-4 glass-card rounded-xl px-3 py-2 text-xs font-semibold text-red-400 flex items-center gap-1.5"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
              FAKE — 97% confidence
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute top-24 left-2 glass-card rounded-xl px-3 py-2 text-xs font-semibold text-amber-400 flex items-center gap-1.5"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Sources: 12 checked
            </motion.div>
          </motion.div>
        </div>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {[
            { val: "10M+", label: "Articles Analyzed" },
            { val: "98.7%", label: "Accuracy Rate" },
            { val: "150+", label: "Fact Sources" },
            { val: "<2s", label: "Analysis Time" },
          ].map((s) => (
            <div
              key={s.label}
              className="glass-card rounded-2xl p-4 text-center border border-border"
            >
              <div className="font-display text-2xl font-black gradient-text">
                {s.val}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* API key CTA banner */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-lg px-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <button
          type="button"
          onClick={onOpenApiKey}
          data-ocid="hero.apikey_banner.button"
          className="w-full glass-card rounded-xl px-4 py-3 border border-amber-500/30 bg-amber-500/5 text-amber-400 text-xs font-medium flex items-center justify-center gap-2 hover:bg-amber-500/10 transition-colors"
        >
          <Zap className="w-3.5 h-3.5" />
          Set your Gemini API key to enable real AI analysis
          <span className="underline font-semibold">Click here →</span>
        </button>
      </motion.div>
    </section>
  );
}
